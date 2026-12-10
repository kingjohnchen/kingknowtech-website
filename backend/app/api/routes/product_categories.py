from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.product_category import ProductCategory
from app.schemas.product_category import (
    ProductCategoryCreate,
    ProductCategoryUpdate,
    ProductCategoryResponse,
)

router = APIRouter()


@router.get("", response_model=list[ProductCategoryResponse])
async def list_categories(
    is_active: Optional[bool] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("category:list")),
):
    query = select(ProductCategory).where(ProductCategory.is_deleted == False)

    if is_active is not None:
        query = query.where(ProductCategory.is_active == is_active)

    query = query.order_by(ProductCategory.sort_order.asc(), ProductCategory.id.asc())
    result = await db.execute(query)
    categories = result.scalars().all()

    return [ProductCategoryResponse.model_validate(c) for c in categories]


@router.post(
    "",
    response_model=ProductCategoryResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_category(
    data: ProductCategoryCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("category:create")),
):
    if data.parent_id:
        parent = await db.execute(
            select(ProductCategory).where(
                ProductCategory.id == data.parent_id,
                ProductCategory.is_deleted == False,
            )
        )
        if not parent.scalar_one_or_none():
            raise HTTPException(status_code=404, detail="父分类不存在")

    category = ProductCategory(
        name_zh=data.name_zh,
        name_en=data.name_en,
        parent_id=data.parent_id,
        sort_order=data.sort_order or 0,
        is_active=data.is_active if data.is_active is not None else True,
    )
    db.add(category)
    await db.commit()
    await db.refresh(category)

    return ProductCategoryResponse.model_validate(category)


@router.get("/{category_id}", response_model=ProductCategoryResponse)
async def get_category(
    category_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("category:list")),
):
    result = await db.execute(
        select(ProductCategory).where(
            ProductCategory.id == category_id,
            ProductCategory.is_deleted == False,
        )
    )
    category = result.scalar_one_or_none()
    if not category:
        raise HTTPException(status_code=404, detail="分类不存在")
    return ProductCategoryResponse.model_validate(category)


@router.put("/{category_id}", response_model=ProductCategoryResponse)
async def update_category(
    category_id: int,
    data: ProductCategoryUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("category:update")),
):
    result = await db.execute(
        select(ProductCategory).where(
            ProductCategory.id == category_id,
            ProductCategory.is_deleted == False,
        )
    )
    category = result.scalar_one_or_none()
    if not category:
        raise HTTPException(status_code=404, detail="分类不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(category, field, value)

    await db.commit()
    await db.refresh(category)
    return ProductCategoryResponse.model_validate(category)


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_category(
    category_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("category:delete")),
):
    result = await db.execute(
        select(ProductCategory).where(
            ProductCategory.id == category_id,
            ProductCategory.is_deleted == False,
        )
    )
    category = result.scalar_one_or_none()
    if not category:
        raise HTTPException(status_code=404, detail="分类不存在")

    category.is_deleted = True
    category.deleted_by = current_user.id
    category.deleted_at = datetime.utcnow()
    await db.commit()
