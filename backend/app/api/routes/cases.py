from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.case import Case, CaseProduct, CaseImage
from app.schemas.case import (
    CaseCreate,
    CaseUpdate,
    CaseResponse,
    CaseListResponse,
)

router = APIRouter()


@router.get("", response_model=CaseListResponse)
async def list_cases(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    is_active: Optional[bool] = Query(None),
    keyword: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("case:list")),
):
    query = select(Case).where(Case.is_deleted == False)

    if is_active is not None:
        query = query.where(Case.is_active == is_active)
    if keyword:
        query = query.where(
            (Case.title_zh.contains(keyword))
            | (Case.title_en.contains(keyword))
        )

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(Case.sort_order.asc(), Case.id.desc())
    result = await db.execute(query)
    cases = result.scalars().all()

    return CaseListResponse(
        items=[CaseResponse.model_validate(c) for c in cases],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post("", response_model=CaseResponse, status_code=status.HTTP_201_CREATED)
async def create_case(
    data: CaseCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("case:create")),
):
    case = Case(
        title_zh=data.title_zh,
        title_en=data.title_en,
        description_zh=data.description_zh,
        description_en=data.description_en,
        cover_image=data.cover_image,
        slug=data.slug,
        sort_order=data.sort_order or 0,
        is_active=data.is_active if data.is_active is not None else True,
        created_by=current_user.id,
        updated_by=current_user.id,
    )
    db.add(case)
    await db.flush()

    for product_id in data.product_ids or []:
        db.add(CaseProduct(case_id=case.id, product_id=product_id))

    await db.commit()
    await db.refresh(case)

    return CaseResponse.model_validate(case)


@router.get("/{case_id}", response_model=CaseResponse)
async def get_case(
    case_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("case:list")),
):
    result = await db.execute(
        select(Case).where(Case.id == case_id, Case.is_deleted == False)
    )
    case = result.scalar_one_or_none()
    if not case:
        raise HTTPException(status_code=404, detail="案例不存在")
    return CaseResponse.model_validate(case)


@router.put("/{case_id}", response_model=CaseResponse)
async def update_case(
    case_id: int,
    data: CaseUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("case:update")),
):
    result = await db.execute(
        select(Case).where(Case.id == case_id, Case.is_deleted == False)
    )
    case = result.scalar_one_or_none()
    if not case:
        raise HTTPException(status_code=404, detail="案例不存在")

    update_data = data.model_dump(exclude_unset=True)
    if "product_ids" in update_data:
        product_ids = update_data.pop("product_ids")
        await db.execute(CaseProduct.__table__.delete().where(CaseProduct.case_id == case_id))
        for product_id in product_ids:
            db.add(CaseProduct(case_id=case_id, product_id=product_id))

    for field, value in update_data.items():
        setattr(case, field, value)
    case.updated_by = current_user.id

    await db.commit()
    await db.refresh(case)
    return CaseResponse.model_validate(case)


@router.delete("/{case_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_case(
    case_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("case:delete")),
):
    result = await db.execute(
        select(Case).where(Case.id == case_id, Case.is_deleted == False)
    )
    case = result.scalar_one_or_none()
    if not case:
        raise HTTPException(status_code=404, detail="案例不存在")

    case.is_deleted = True
    case.deleted_by = current_user.id
    case.deleted_at = datetime.utcnow()
    await db.commit()
