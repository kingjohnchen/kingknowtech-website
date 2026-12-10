from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.banner import Banner
from app.schemas.banner import BannerCreate, BannerUpdate, BannerResponse, BannerListResponse

router = APIRouter()


@router.get("", response_model=BannerListResponse)
async def list_banners(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    position: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("banner:list")),
):
    query = select(Banner).where(Banner.is_deleted == False)

    if position:
        query = query.where(Banner.position == position)
    if is_active is not None:
        query = query.where(Banner.is_active == is_active)

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(Banner.sort_order.asc(), Banner.id.desc())
    result = await db.execute(query)
    banners = result.scalars().all()

    return BannerListResponse(
        items=[BannerResponse.model_validate(b) for b in banners],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=BannerResponse, status_code=status.HTTP_201_CREATED)
async def create_banner(
    data: BannerCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("banner:create")),
):
    banner = Banner(
        title_zh=data.title_zh,
        title_en=data.title_en,
        subtitle_zh=data.subtitle_zh,
        subtitle_en=data.subtitle_en,
        image_url=data.image_url,
        link_url=data.link_url,
        position=data.position,
        sort_order=data.sort_order or 0,
        is_active=data.is_active if data.is_active is not None else True,
        created_by=current_user.id,
    )
    db.add(banner)
    await db.commit()
    await db.refresh(banner)

    return BannerResponse.model_validate(banner)


@router.get("/{banner_id}", response_model=BannerResponse)
async def get_banner(
    banner_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("banner:list")),
):
    result = await db.execute(
        select(Banner).where(Banner.id == banner_id, Banner.is_deleted == False)
    )
    banner = result.scalar_one_or_none()
    if not banner:
        raise HTTPException(status_code=404, detail="轮播图不存在")
    return BannerResponse.model_validate(banner)


@router.put("/{banner_id}", response_model=BannerResponse)
async def update_banner(
    banner_id: int,
    data: BannerUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("banner:update")),
):
    result = await db.execute(
        select(Banner).where(Banner.id == banner_id, Banner.is_deleted == False)
    )
    banner = result.scalar_one_or_none()
    if not banner:
        raise HTTPException(status_code=404, detail="轮播图不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(banner, field, value)

    await db.commit()
    await db.refresh(banner)
    return BannerResponse.model_validate(banner)


@router.delete("/{banner_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_banner(
    banner_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("banner:delete")),
):
    result = await db.execute(
        select(Banner).where(Banner.id == banner_id, Banner.is_deleted == False)
    )
    banner = result.scalar_one_or_none()
    if not banner:
        raise HTTPException(status_code=404, detail="轮播图不存在")

    banner.is_deleted = True
    banner.deleted_by = current_user.id
    banner.deleted_at = datetime.utcnow()
    await db.commit()
