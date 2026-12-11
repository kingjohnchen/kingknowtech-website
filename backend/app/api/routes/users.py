from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, or_
from sqlalchemy.orm import selectinload
from typing import Optional

from app.core.database import get_db
from app.core.security import hash_password
from app.api.deps import get_current_user, require_permission
from app.models.admin_user import AdminUser
from app.models.user_role import UserRole
from app.schemas.user import UserCreate, UserUpdate, UserResponse, UserListResponse

router = APIRouter()


@router.get("", response_model=UserListResponse)
async def list_users(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    keyword: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("user:list")),
):
    query = select(AdminUser).options(selectinload(AdminUser.roles)).where(AdminUser.is_deleted == False)

    if keyword:
        query = query.where(
            (AdminUser.username.contains(keyword))
            | (AdminUser.real_name.contains(keyword))
            | (AdminUser.email.contains(keyword))
        )

    if is_active is not None:
        query = query.where(AdminUser.is_active == is_active)

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(AdminUser.id.desc())
    result = await db.execute(query)
    users = result.scalars().all()

    return UserListResponse(
        items=[UserResponse.model_validate(u) for u in users],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    data: UserCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("user:create")),
):
    conditions = [AdminUser.username == data.username]
    if data.email:
        conditions.append(AdminUser.email == data.email)
    existing = await db.execute(
        select(AdminUser).where(or_(*conditions))
    )
    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="用户名或邮箱已存在",
        )

    user = AdminUser(
        username=data.username,
        email=data.email,
        hashed_password=hash_password(data.password),
        real_name=data.real_name,
        avatar=data.avatar,
        is_active=data.is_active,
        is_superuser=data.is_superuser,
    )
    db.add(user)
    await db.flush()

    for role_id in data.role_ids:
        db.add(UserRole(user_id=user.id, role_id=role_id))

    await db.commit()
    await db.refresh(user)

    return UserResponse.model_validate(user)


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("user:list")),
):
    result = await db.execute(
        select(AdminUser).where(AdminUser.id == user_id, AdminUser.is_deleted == False)
    )
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")
    return UserResponse.model_validate(user)


@router.put("/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: int,
    data: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("user:update")),
):
    result = await db.execute(
        select(AdminUser).where(AdminUser.id == user_id, AdminUser.is_deleted == False)
    )
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")

    update_data = data.model_dump(exclude_unset=True)
    if "password" in update_data:
        user.hashed_password = hash_password(update_data.pop("password"))
    if "role_ids" in update_data:
        role_ids = update_data.pop("role_ids")
        await db.execute(
            UserRole.__table__.delete().where(UserRole.user_id == user_id)
        )
        for role_id in role_ids:
            db.add(UserRole(user_id=user_id, role_id=role_id))

    for field, value in update_data.items():
        setattr(user, field, value)

    await db.commit()
    await db.refresh(user)
    return UserResponse.model_validate(user)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(
    user_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("user:delete")),
):
    result = await db.execute(
        select(AdminUser).where(AdminUser.id == user_id, AdminUser.is_deleted == False)
    )
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="用户不存在")

    user.is_deleted = True
    user.deleted_by = current_user.id
    from datetime import datetime
    user.deleted_at = datetime.utcnow()
    await db.commit()
