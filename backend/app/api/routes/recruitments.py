from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.recruitment import Recruitment
from app.schemas.recruitment import (
    RecruitmentCreate,
    RecruitmentUpdate,
    RecruitmentResponse,
    RecruitmentListResponse,
)

router = APIRouter()


@router.get("", response_model=RecruitmentListResponse)
async def list_recruitments(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    channel: Optional[str] = Query(None),
    job_type: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    keyword: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("recruitment:list")),
):
    query = select(Recruitment).where(Recruitment.is_deleted == False)

    if channel:
        query = query.where(Recruitment.channel == channel)
    if job_type:
        query = query.where(Recruitment.job_type == job_type)
    if is_active is not None:
        query = query.where(Recruitment.is_active == is_active)
    if keyword:
        query = query.where(
            (Recruitment.title_zh.contains(keyword))
            | (Recruitment.title_en.contains(keyword))
        )

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(Recruitment.id.desc())
    result = await db.execute(query)
    recruitments = result.scalars().all()

    return RecruitmentListResponse(
        items=[RecruitmentResponse.model_validate(r) for r in recruitments],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=RecruitmentResponse, status_code=status.HTTP_201_CREATED)
async def create_recruitment(
    data: RecruitmentCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("recruitment:create")),
):
    recruitment = Recruitment(
        title_zh=data.title_zh,
        title_en=data.title_en,
        channel=data.channel,
        job_type=data.job_type,
        department=data.department,
        location=data.location,
        education=data.education,
        experience_years=data.experience_years or 0,
        salary_min=data.salary_min,
        salary_max=data.salary_max,
        responsibilities_zh=data.responsibilities_zh,
        responsibilities_en=data.responsibilities_en,
        requirements_zh=data.requirements_zh,
        requirements_en=data.requirements_en,
        benefits_zh=data.benefits_zh,
        benefits_en=data.benefits_en,
        is_active=data.is_active if data.is_active is not None else True,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    db.add(recruitment)
    await db.commit()
    await db.refresh(recruitment)

    return RecruitmentResponse.model_validate(recruitment)


@router.get("/{recruitment_id}", response_model=RecruitmentResponse)
async def get_recruitment(
    recruitment_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("recruitment:list")),
):
    result = await db.execute(
        select(Recruitment).where(
            Recruitment.id == recruitment_id,
            Recruitment.is_deleted == False,
        )
    )
    recruitment = result.scalar_one_or_none()
    if not recruitment:
        raise HTTPException(status_code=404, detail="招聘信息不存在")
    return RecruitmentResponse.model_validate(recruitment)


@router.put("/{recruitment_id}", response_model=RecruitmentResponse)
async def update_recruitment(
    recruitment_id: int,
    data: RecruitmentUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("recruitment:update")),
):
    result = await db.execute(
        select(Recruitment).where(
            Recruitment.id == recruitment_id,
            Recruitment.is_deleted == False,
        )
    )
    recruitment = result.scalar_one_or_none()
    if not recruitment:
        raise HTTPException(status_code=404, detail="招聘信息不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(recruitment, field, value)
    recruitment.updated_by = current_user.id

    await db.commit()
    await db.refresh(recruitment)
    return RecruitmentResponse.model_validate(recruitment)


@router.delete("/{recruitment_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_recruitment(
    recruitment_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("recruitment:delete")),
):
    result = await db.execute(
        select(Recruitment).where(
            Recruitment.id == recruitment_id,
            Recruitment.is_deleted == False,
        )
    )
    recruitment = result.scalar_one_or_none()
    if not recruitment:
        raise HTTPException(status_code=404, detail="招聘信息不存在")

    recruitment.is_deleted = True
    recruitment.deleted_by = current_user.id
    recruitment.deleted_at = datetime.utcnow()
    await db.commit()
