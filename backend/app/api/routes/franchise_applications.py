from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.franchise_application import FranchiseApplication
from app.schemas.franchise_application import (
    FranchiseApplicationCreate,
    FranchiseApplicationUpdate,
    FranchiseApplicationResponse,
    FranchiseApplicationListResponse,
    FranchiseApplicationReview,
)

router = APIRouter()


@router.get("", response_model=FranchiseApplicationListResponse)
async def list_franchise_applications(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    status: Optional[str] = Query(None),
    keyword: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("franchise:list")),
):
    query = select(FranchiseApplication).where(FranchiseApplication.is_deleted == False)

    if status:
        query = query.where(FranchiseApplication.status == status)
    if keyword:
        query = query.where(
            (FranchiseApplication.applicant_name.contains(keyword))
            | (FranchiseApplication.phone.contains(keyword))
            | (FranchiseApplication.email.contains(keyword))
        )

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(FranchiseApplication.created_at.desc())
    result = await db.execute(query)
    applications = result.scalars().all()

    return FranchiseApplicationListResponse(
        items=[FranchiseApplicationResponse.model_validate(a) for a in applications],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=FranchiseApplicationResponse, status_code=status.HTTP_201_CREATED)
async def create_franchise_application(
    data: FranchiseApplicationCreate,
    db: AsyncSession = Depends(get_db),
):
    application = FranchiseApplication(
        applicant_name=data.applicant_name,
        phone=data.phone,
        email=data.email,
        city=data.city,
        investment_budget=data.investment_budget,
        message=data.message,
        status="pending",
    )
    db.add(application)
    await db.commit()
    await db.refresh(application)

    return FranchiseApplicationResponse.model_validate(application)


@router.get("/{application_id}", response_model=FranchiseApplicationResponse)
async def get_franchise_application(
    application_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("franchise:list")),
):
    result = await db.execute(
        select(FranchiseApplication).where(
            FranchiseApplication.id == application_id,
            FranchiseApplication.is_deleted == False,
        )
    )
    application = result.scalar_one_or_none()
    if not application:
        raise HTTPException(status_code=404, detail="加盟申请不存在")
    return FranchiseApplicationResponse.model_validate(application)


@router.put("/{application_id}/review", response_model=FranchiseApplicationResponse)
async def review_franchise_application(
    application_id: int,
    data: FranchiseApplicationReview,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("franchise:review")),
):
    result = await db.execute(
        select(FranchiseApplication).where(
            FranchiseApplication.id == application_id,
            FranchiseApplication.is_deleted == False,
        )
    )
    application = result.scalar_one_or_none()
    if not application:
        raise HTTPException(status_code=404, detail="加盟申请不存在")

    application.status = data.status
    application.remark = data.remark
    application.reviewed_by = current_user.id
    application.reviewed_at = datetime.utcnow()

    await db.commit()
    await db.refresh(application)
    return FranchiseApplicationResponse.model_validate(application)


@router.delete("/{application_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_franchise_application(
    application_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("franchise:list")),
):
    result = await db.execute(
        select(FranchiseApplication).where(
            FranchiseApplication.id == application_id,
            FranchiseApplication.is_deleted == False,
        )
    )
    application = result.scalar_one_or_none()
    if not application:
        raise HTTPException(status_code=404, detail="加盟申请不存在")

    application.is_deleted = True
    application.deleted_by = current_user.id
    application.deleted_at = datetime.utcnow()
    await db.commit()
