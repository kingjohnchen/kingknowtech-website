from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.campus import CampusTimeline
from app.schemas.campus_timeline import (
    CampusTimelineCreate,
    CampusTimelineUpdate,
    CampusTimelineResponse,
)

router = APIRouter()


@router.get("", response_model=list[CampusTimelineResponse])
async def list_campus_timeline(
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:list")),
):
    result = await db.execute(
        select(CampusTimeline).order_by(CampusTimeline.sort_order.asc())
    )
    timeline_items = result.scalars().all()

    return [CampusTimelineResponse.model_validate(t) for t in timeline_items]


@router.post(
    "",
    response_model=CampusTimelineResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_campus_timeline(
    data: CampusTimelineCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:create")),
):
    timeline_item = CampusTimeline(
        stage_zh=data.stage_zh,
        stage_en=data.stage_en,
        month=data.month,
        sort_order=data.sort_order or 0,
    )
    db.add(timeline_item)
    await db.commit()
    await db.refresh(timeline_item)

    return CampusTimelineResponse.model_validate(timeline_item)


@router.get("/{timeline_id}", response_model=CampusTimelineResponse)
async def get_campus_timeline(
    timeline_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:list")),
):
    result = await db.execute(
        select(CampusTimeline).where(CampusTimeline.id == timeline_id)
    )
    timeline_item = result.scalar_one_or_none()
    if not timeline_item:
        raise HTTPException(status_code=404, detail="校招时间线不存在")
    return CampusTimelineResponse.model_validate(timeline_item)


@router.put("/{timeline_id}", response_model=CampusTimelineResponse)
async def update_campus_timeline(
    timeline_id: int,
    data: CampusTimelineUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:update")),
):
    result = await db.execute(
        select(CampusTimeline).where(CampusTimeline.id == timeline_id)
    )
    timeline_item = result.scalar_one_or_none()
    if not timeline_item:
        raise HTTPException(status_code=404, detail="校招时间线不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(timeline_item, field, value)

    await db.commit()
    await db.refresh(timeline_item)
    return CampusTimelineResponse.model_validate(timeline_item)


@router.delete("/{timeline_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_campus_timeline(
    timeline_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:delete")),
):
    result = await db.execute(
        select(CampusTimeline).where(CampusTimeline.id == timeline_id)
    )
    timeline_item = result.scalar_one_or_none()
    if not timeline_item:
        raise HTTPException(status_code=404, detail="校招时间线不存在")

    await db.delete(timeline_item)
    await db.commit()
