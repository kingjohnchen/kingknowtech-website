from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Optional
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission, get_current_user
from app.models.admin_user import AdminUser
from app.models.campus import CampusProject
from app.schemas.campus_project import (
    CampusProjectCreate,
    CampusProjectUpdate,
    CampusProjectResponse,
    CampusProjectListResponse,
)

router = APIRouter()


@router.get("", response_model=CampusProjectListResponse)
async def list_campus_projects(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    is_active: Optional[bool] = Query(None),
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(get_current_user),
):
    query = select(CampusProject)

    if is_active is not None:
        query = query.where(CampusProject.is_active == is_active)

    count_query = select(func.count()).select_from(query.subquery())
    total_result = await db.execute(count_query)
    total = total_result.scalar()

    offset = (page - 1) * page_size
    query = query.offset(offset).limit(page_size).order_by(
        CampusProject.sort_order.asc(), CampusProject.id.desc()
    )
    result = await db.execute(query)
    projects = result.scalars().all()

    return CampusProjectListResponse(
        items=[CampusProjectResponse.model_validate(p) for p in projects],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post(
    "",
    response_model=CampusProjectResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_campus_project(
    data: CampusProjectCreate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:create")),
):
    project = CampusProject(
        title_zh=data.title_zh,
        title_en=data.title_en,
        content_zh=data.content_zh,
        content_en=data.content_en,
        cover_image=data.cover_image,
        sort_order=data.sort_order or 0,
        is_active=data.is_active if data.is_active is not None else True,
    )
    db.add(project)
    await db.commit()
    await db.refresh(project)

    return CampusProjectResponse.model_validate(project)


@router.get("/{project_id}", response_model=CampusProjectResponse)
async def get_campus_project(
    project_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(get_current_user),
):
    result = await db.execute(
        select(CampusProject).where(CampusProject.id == project_id)
    )
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="校招项目不存在")
    return CampusProjectResponse.model_validate(project)


@router.put("/{project_id}", response_model=CampusProjectResponse)
async def update_campus_project(
    project_id: int,
    data: CampusProjectUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:update")),
):
    result = await db.execute(
        select(CampusProject).where(CampusProject.id == project_id)
    )
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="校招项目不存在")

    update_data = data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(project, field, value)

    await db.commit()
    await db.refresh(project)
    return CampusProjectResponse.model_validate(project)


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_campus_project(
    project_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("campus:delete")),
):
    result = await db.execute(
        select(CampusProject).where(CampusProject.id == project_id)
    )
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="校招项目不存在")

    await db.delete(project)
    await db.commit()
