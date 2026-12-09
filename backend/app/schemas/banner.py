from datetime import datetime
from pydantic import BaseModel, Field
from typing import Optional

class BannerCreate(BaseModel):
    title_zh: str = Field(..., max_length=100)
    title_en: str = Field(..., max_length=100)
    subtitle_zh: Optional[str] = Field(None, max_length=200)
    subtitle_en: Optional[str] = Field(None, max_length=300)
    image_url: str = Field(..., max_length=500)
    link_url: Optional[str] = Field(None, max_length=500)
    position: str = Field(..., pattern="^(home|product|news)$")
    sort_order: Optional[int] = 0
    is_active: Optional[bool] = True

class BannerUpdate(BaseModel):
    title_zh: Optional[str] = Field(None, max_length=100)
    title_en: Optional[str] = Field(None, max_length=100)
    subtitle_zh: Optional[str] = Field(None, max_length=200)
    subtitle_en: Optional[str] = Field(None, max_length=300)
    image_url: Optional[str] = Field(None, max_length=500)
    link_url: Optional[str] = Field(None, max_length=500)
    position: Optional[str] = Field(None, pattern="^(home|product|news)$")
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None

class BannerResponse(BaseModel):
    id: int
    title_zh: str
    title_en: str
    subtitle_zh: Optional[str] = None
    subtitle_en: Optional[str] = None
    image_url: str
    link_url: Optional[str] = None
    position: str
    sort_order: int
    is_active: bool
    created_by: Optional[int] = None
    created_at: datetime
    updated_at: datetime
    model_config = {"from_attributes": True}

class BannerListResponse(BaseModel):
    items: list[BannerResponse]
    total: int
    page: int
    page_size: int
