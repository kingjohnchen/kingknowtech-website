from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.permission import Permission
from app.schemas.permission import PermissionResponse

router = APIRouter()


@router.get("", response_model=list[PermissionResponse])
async def list_permissions(
    module: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("role:list")),
):
    query = select(Permission)
    if module:
        query = query.where(Permission.module == module)

    result = await db.execute(query.order_by(Permission.module, Permission.id))
    permissions = result.scalars().all()

    return [PermissionResponse.model_validate(p) for p in permissions]
