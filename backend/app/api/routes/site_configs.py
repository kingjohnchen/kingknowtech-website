from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime

from app.core.database import get_db
from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.models.site_config import SiteConfig
from app.schemas.site_config import SiteConfigUpdate, SiteConfigResponse

router = APIRouter()


@router.get("", response_model=list[SiteConfigResponse])
async def list_site_configs(
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("config:list")),
):
    result = await db.execute(select(SiteConfig).order_by(SiteConfig.id))
    configs = result.scalars().all()

    return [SiteConfigResponse.model_validate(c) for c in configs]


@router.put("", response_model=list[SiteConfigResponse])
async def update_site_configs(
    data: list[SiteConfigUpdate],
    db: AsyncSession = Depends(get_db),
    current_user: AdminUser = Depends(require_permission("config:update")),
):
    for item in data:
        result = await db.execute(
            select(SiteConfig).where(SiteConfig.key == item.key)
        )
        config = result.scalar_one_or_none()
        if config:
            config.value = item.value
            config.updated_at = datetime.utcnow()

    await db.commit()

    result = await db.execute(select(SiteConfig).order_by(SiteConfig.id))
    configs = result.scalars().all()

    return [SiteConfigResponse.model_validate(c) for c in configs]
