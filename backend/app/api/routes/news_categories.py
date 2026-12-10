from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.news_category import NewsCategory
from app.schemas.news_category import (
    NewsCategoryCreate,
    NewsCategoryUpdate,
    NewsCategoryResponse,
)

router = APIRouter()


@router.get("", response_model=list[NewsCategoryResponse])
async def list_news_categories(
    is_active: bool | None = None,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news_category:list")),
):
    query = select(NewsCategory)
    if is_active is not None:
        query = query.where(NewsCategory.is_active == is_active)

    query = query.order_by(NewsCategory.sort_order.asc(), NewsCategory.id.asc())
    result = await db.execute(query)
    categories = result.scalars().all()

    return [NewsCategoryResponse.model_validate(c) for c in categories]


@router.post(
    "",
    response_model=NewsCategoryResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_news_category(
    data: NewsCategoryCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news_category:create")),
):
    category = NewsCategory(
        name_zh=data.name_zh,
        name_en=data.name_en,
        sort_order=data.sort_order or 0,
        is_active=data.is_active if data.is_active is not None else True,
    )
    db.add(category)
    await db.commit()
    await db.refresh(category)

    return NewsCategoryResponse.model_validate(category)


@router.get("/{category_id}", response_model=NewsCategoryResponse)
async def get_news_category(
    category_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news_category:list")),
):
    result = await db.execute(
        select(NewsCategory).where(NewsCategory.id == category_id)
    )
    category = result.scalar_one_or_none()
    if not category:
        raise HTTPException(status_code=404, detail="新闻分类不存在")
    return NewsCategoryResponse.model_validate(category)


@router.put("/{category_id}", response_model=NewsCategoryResponse)
async def update_news_category(
    category_id: int,
    data: NewsCategoryUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news_category:update")),
):
    result = await db.execute(
        select(NewsCategory).where(NewsCategory.id == category_id)
    )
    category = result.scalar_one_or_none()
    if not category:
        raise HTTPException(status_code=404, detail="新闻分类不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(category, field, value)

    await db.commit()
    await db.refresh(category)
    return NewsCategoryResponse.model_validate(category)


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_news_category(
    category_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news_category:delete")),
):
    result = await db.execute(
        select(NewsCategory).where(NewsCategory.id == category_id)
    )
    category = result.scalar_one_or_none()
    if not category:
        raise HTTPException(status_code=404, detail="新闻分类不存在")

    await db.delete(category)
    await db.commit()
