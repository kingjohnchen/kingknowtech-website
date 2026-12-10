from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.store import Store
from app.schemas.store import StoreCreate, StoreUpdate, StoreResponse, StoreListResponse

router = APIRouter()


@router.get("", response_model=StoreListResponse)
async def list_stores(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    province: Optional[str] = Query(None),
    city: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    keyword: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("store:list")),
):
    query = select(Store).where(Store.is_deleted == False)

    if province:
        query = query.where(Store.province == province)
    if city:
        query = query.where(Store.city == city)
    if is_active is not None:
        query = query.where(Store.is_active == is_active)
    if keyword:
        query = query.where(Store.name.contains(keyword) | Store.address.contains(keyword))

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(Store.id.desc())
    result = await db.execute(query)
    stores = result.scalars().all()

    return StoreListResponse(
        items=[StoreResponse.model_validate(s) for s in stores],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=StoreResponse, status_code=status.HTTP_201_CREATED)
async def create_store(
    data: StoreCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("store:create")),
):
    store = Store(
        name=data.name,
        address=data.address,
        phone=data.phone,
        latitude=data.latitude,
        longitude=data.longitude,
        business_hours=data.business_hours,
        province=data.province,
        city=data.city,
        district=data.district,
        cover_image=data.cover_image,
        is_active=data.is_active if data.is_active is not None else True,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    db.add(store)
    await db.commit()
    await db.refresh(store)

    return StoreResponse.model_validate(store)


@router.get("/{store_id}", response_model=StoreResponse)
async def get_store(
    store_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("store:list")),
):
    result = await db.execute(
        select(Store).where(Store.id == store_id, Store.is_deleted == False)
    )
    store = result.scalar_one_or_none()
    if not store:
        raise HTTPException(status_code=404, detail="网点不存在")
    return StoreResponse.model_validate(store)


@router.put("/{store_id}", response_model=StoreResponse)
async def update_store(
    store_id: int,
    data: StoreUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("store:update")),
):
    result = await db.execute(
        select(Store).where(Store.id == store_id, Store.is_deleted == False)
    )
    store = result.scalar_one_or_none()
    if not store:
        raise HTTPException(status_code=404, detail="网点不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(store, field, value)
    store.updated_by = current_user.id

    await db.commit()
    await db.refresh(store)
    return StoreResponse.model_validate(store)


@router.delete("/{store_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_store(
    store_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("store:delete")),
):
    result = await db.execute(
        select(Store).where(Store.id == store_id, Store.is_deleted == False)
    )
    store = result.scalar_one_or_none()
    if not store:
        raise HTTPException(status_code=404, detail="网点不存在")

    store.is_deleted = True
    store.deleted_by = current_user.id
    store.deleted_at = datetime.utcnow()
    await db.commit()
