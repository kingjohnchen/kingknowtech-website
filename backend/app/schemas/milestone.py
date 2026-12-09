from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class MilestoneCreate(BaseModel):
    event_date: str = Field(..., max_length=20)
    title_zh: str = Field(..., max_length=100)
    title_en: str = Field(..., max_length=100)
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    image_url: Optional[str] = Field(None, max_length=500)
    sort_order: Optional[int] = 0
    is_active: Optional[bool] = True


class MilestoneUpdate(BaseModel):
    event_date: Optional[str] = Field(None, max_length=20)
    title_zh: Optional[str] = Field(None, max_length=100)
    title_en: Optional[str] = Field(None, max_length=100)
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    image_url: Optional[str] = Field(None, max_length=500)
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None


class MilestoneResponse(BaseModel):
    id: int
    event_date: str
    title_zh: str
    title_en: str
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    image_url: Optional[str] = None
    sort_order: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class MilestoneListResponse(BaseModel):
    items: list[MilestoneResponse]
    total: int
    page: int
    page_size: int
