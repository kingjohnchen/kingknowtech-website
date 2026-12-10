from datetime import datetime
from pydantic import BaseModel, Field
from typing import Optional


class CampusProjectCreate(BaseModel):
    title_zh: str = Field(..., max_length=100)
    title_en: str = Field(..., max_length=100)
    content_zh: Optional[str] = None
    content_en: Optional[str] = None
    cover_image: Optional[str] = Field(None, max_length=500)
    sort_order: Optional[int] = 0
    is_active: Optional[bool] = True


class CampusProjectUpdate(BaseModel):
    title_zh: Optional[str] = Field(None, max_length=100)
    title_en: Optional[str] = Field(None, max_length=100)
    content_zh: Optional[str] = None
    content_en: Optional[str] = None
    cover_image: Optional[str] = Field(None, max_length=500)
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None


class CampusProjectResponse(BaseModel):
    id: int
    title_zh: str
    title_en: str
    content_zh: Optional[str] = None
    content_en: Optional[str] = None
    cover_image: Optional[str] = None
    sort_order: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class CampusProjectListResponse(BaseModel):
    items: list[CampusProjectResponse]
    total: int
    page: int
    page_size: int
