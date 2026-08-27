from fastapi import Depends, Header
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.exceptions import ForbiddenException, UnauthorizedException
from app.core.security import decode_token


async def get_current_user(
    authorization: str = Header(None),
    db: AsyncSession = Depends(get_db),
):
    if not authorization or not authorization.startswith("Bearer "):
        raise UnauthorizedException("未提供认证令牌")

    token = authorization.split(" ", 1)[1]
    payload = decode_token(token)
    if payload is None or payload.get("type") != "access":
        raise UnauthorizedException("令牌无效或已过期")

    user_id = payload.get("sub")
    if user_id is None:
        raise UnauthorizedException("令牌内容无效")

    from app.models.admin_user import AdminUser

    result = await db.execute(select(AdminUser).where(AdminUser.id == int(user_id)))
    user = result.scalar_one_or_none()

    if user is None:
        raise UnauthorizedException("用户不存在")
    if not user.is_active:
        raise UnauthorizedException("账号已被禁用")
    if user.is_deleted:
        raise UnauthorizedException("账号已被删除")

    return user


def require_permission(permission_code: str):
    async def checker(
        current_user=Depends(get_current_user),
        db: AsyncSession = Depends(get_db),
    ):
        if current_user.is_superuser:
            return current_user

        from app.models.user_role import UserRole
        from app.models.role_permission import RolePermission
        from app.models.permission import Permission

        result = await db.execute(
            select(Permission.id)
            .join(RolePermission, RolePermission.permission_id == Permission.id)
            .join(UserRole, UserRole.role_id == RolePermission.role_id)
            .where(UserRole.user_id == current_user.id)
            .where(Permission.code == permission_code)
        )
        if result.scalar_one_or_none() is None:
            raise ForbiddenException(f"权限不足：需要 {permission_code}")

        return current_user

    return checker
