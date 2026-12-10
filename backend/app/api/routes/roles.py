from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.role import Role
from app.models.role_permission import RolePermission
from app.schemas.role import RoleCreate, RoleUpdate, RoleResponse, RoleListResponse

router = APIRouter()


@router.get("", response_model=RoleListResponse)
async def list_roles(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    keyword: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("role:list")),
):
    query = select(Role)

    if keyword:
        query = query.where(
            (Role.name.contains(keyword)) | (Role.code.contains(keyword))
        )

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(Role.id.asc())
    result = await db.execute(query)
    roles = result.scalars().all()

    # 批量查询每个角色的权限数
    role_ids = [r.id for r in roles]
    perm_counts = {}
    if role_ids:
        pc_result = await db.execute(
            select(RolePermission.role_id, func.count(RolePermission.permission_id))
            .where(RolePermission.role_id.in_(role_ids))
            .group_by(RolePermission.role_id)
        )
        perm_counts = dict(pc_result.all())

    items = []
    for r in roles:
        resp = RoleResponse.model_validate(r)
        resp.permission_count = perm_counts.get(r.id, 0)
        items.append(resp)

    return RoleListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=RoleResponse, status_code=status.HTTP_201_CREATED)
async def create_role(
    data: RoleCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("role:create")),
):
    existing = await db.execute(
        select(Role).where((Role.name == data.name) | (Role.code == data.code))
    )
    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="角色名称或编码已存在",
        )

    role = Role(
        name=data.name,
        code=data.code,
        description=data.description,
        is_system=data.is_system or False,
    )
    db.add(role)
    await db.flush()

    for permission_id in data.permission_ids:
        db.add(RolePermission(role_id=role.id, permission_id=permission_id))

    await db.commit()
    await db.refresh(role)

    return RoleResponse.model_validate(role)


@router.get("/{role_id}", response_model=RoleResponse)
async def get_role(
    role_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("role:list")),
):
    result = await db.execute(select(Role).where(Role.id == role_id))
    role = result.scalar_one_or_none()
    if not role:
        raise HTTPException(status_code=404, detail="角色不存在")
    return RoleResponse.model_validate(role)


@router.put("/{role_id}", response_model=RoleResponse)
async def update_role(
    role_id: int,
    data: RoleUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("role:update")),
):
    result = await db.execute(select(Role).where(Role.id == role_id))
    role = result.scalar_one_or_none()
    if not role:
        raise HTTPException(status_code=404, detail="角色不存在")

    if role.is_system:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="系统内置角色不可修改",
        )

    update_data = data.model_dump(exclude_unset=True)
    if "permission_ids" in update_data:
        permission_ids = update_data.pop("permission_ids")
        await db.execute(
            RolePermission.__table__.delete().where(RolePermission.role_id == role_id)
        )
        for permission_id in permission_ids:
            db.add(RolePermission(role_id=role_id, permission_id=permission_id))

    for field, value in update_data.items():
        setattr(role, field, value)

    await db.commit()
    await db.refresh(role)
    return RoleResponse.model_validate(role)


@router.delete("/{role_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_role(
    role_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("role:delete")),
):
    result = await db.execute(select(Role).where(Role.id == role_id))
    role = result.scalar_one_or_none()
    if not role:
        raise HTTPException(status_code=404, detail="角色不存在")

    if role.is_system:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="系统内置角色不可删除",
        )

    await db.delete(role)
    await db.commit()
