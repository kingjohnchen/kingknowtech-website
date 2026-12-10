from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.news import News
from app.schemas.news import NewsCreate, NewsUpdate, NewsResponse, NewsListResponse

router = APIRouter()


@router.get("", response_model=NewsListResponse)
async def list_news(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    category_id: Optional[int] = Query(None),
    is_published: Optional[bool] = Query(None),
    keyword: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news:list")),
):
    query = select(News).where(News.is_deleted == False)

    if category_id:
        query = query.where(News.category_id == category_id)
    if is_published is not None:
        query = query.where(News.is_published == is_published)
    if keyword:
        query = query.where(
            (News.title_zh.contains(keyword)) | (News.title_en.contains(keyword))
        )

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(News.published_at.desc(), News.id.desc())
    result = await db.execute(query)
    news_items = result.scalars().all()

    return NewsListResponse(
        items=[NewsResponse.model_validate(n) for n in news_items],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=NewsResponse, status_code=status.HTTP_201_CREATED)
async def create_news(
    data: NewsCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news:create")),
):
    news_item = News(
        title_zh=data.title_zh,
        title_en=data.title_en,
        summary_zh=data.summary_zh,
        summary_en=data.summary_en,
        content_zh=data.content_zh,
        content_en=data.content_en,
        cover_image=data.cover_image,
        category_id=data.category_id,
        slug=data.slug,
        is_published=data.is_published or False,
        published_at=datetime.utcnow() if data.is_published else None,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    db.add(news_item)
    await db.commit()
    await db.refresh(news_item)

    return NewsResponse.model_validate(news_item)


@router.get("/{news_id}", response_model=NewsResponse)
async def get_news(
    news_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news:list")),
):
    result = await db.execute(
        select(News).where(News.id == news_id, News.is_deleted == False)
    )
    news_item = result.scalar_one_or_none()
    if not news_item:
        raise HTTPException(status_code=404, detail="新闻不存在")
    return NewsResponse.model_validate(news_item)


@router.put("/{news_id}", response_model=NewsResponse)
async def update_news(
    news_id: int,
    data: NewsUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news:update")),
):
    result = await db.execute(
        select(News).where(News.id == news_id, News.is_deleted == False)
    )
    news_item = result.scalar_one_or_none()
    if not news_item:
        raise HTTPException(status_code=404, detail="新闻不存在")

    update_data = data.model_dump(exclude_unset=True)
    if "is_published" in update_data and update_data["is_published"] and not news_item.published_at:
        update_data["published_at"] = datetime.utcnow()
    
    for field, value in update_data.items():
        setattr(news_item, field, value)
    news_item.updated_by = current_user.id

    await db.commit()
    await db.refresh(news_item)
    return NewsResponse.model_validate(news_item)


@router.delete("/{news_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_news(
    news_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("news:delete")),
):
    result = await db.execute(
        select(News).where(News.id == news_id, News.is_deleted == False)
    )
    news_item = result.scalar_one_or_none()
    if not news_item:
        raise HTTPException(status_code=404, detail="新闻不存在")

    news_item.is_deleted = True
    news_item.deleted_by = current_user.id
    news_item.deleted_at = datetime.utcnow()
    await db.commit()
