from fastapi import APIRouter, Depends, Query, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime, timedelta

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.page_view import PageView
from app.schemas.page_view import PageViewStatsResponse

router = APIRouter()


@router.get("/stats", response_model=PageViewStatsResponse)
async def get_page_view_stats(
    days: int = Query(7, ge=1, le=90),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("dashboard:view")),
):
    start_date = datetime.utcnow() - timedelta(days=days)

    total_query = select(func.count()).select_from(PageView).where(
        PageView.visited_at >= start_date
    )
    total_result = await db.execute(total_query)
    total_views = total_result.scalar()

    uv_query = select(func.count(func.distinct(PageView.session_id))).where(
        PageView.visited_at >= start_date
    )
    uv_result = await db.execute(uv_query)
    total_visitors = uv_result.scalar()

    return PageViewStatsResponse(
        total_views=total_views,
        total_visitors=total_visitors,
        days=days,
    )
