from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime, timedelta

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.operation_log import OperationLog
from app.schemas.operation_log import OperationLogResponse, OperationLogListResponse

router = APIRouter()


@router.get("", response_model=OperationLogListResponse)
async def list_operation_logs(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    user_id: Optional[int] = Query(None),
    target_type: Optional[str] = Query(None),
    action: Optional[str] = Query(None),
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("log:list")),
):
    query = select(OperationLog)

    if user_id:
        query = query.where(OperationLog.user_id == user_id)
    if target_type:
        query = query.where(OperationLog.target_type == target_type)
    if action:
        query = query.where(OperationLog.action == action)
    if start_date:
        query = query.where(OperationLog.created_at >= datetime.fromisoformat(start_date))
    if end_date:
        query = query.where(OperationLog.created_at <= datetime.fromisoformat(end_date))

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(OperationLog.created_at.desc())
    result = await db.execute(query)
    logs = result.scalars().all()

    return OperationLogListResponse(
        items=[OperationLogResponse.model_validate(log) for log in logs],
        total=total,
        page=page,
        page_size=page_size,
    )
