from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class NewsCreate(BaseModel):
    title_zh: str = Field(..., max_length=200)
    title_en: str = Field(..., max_length=200)
    summary_zh: Optional[str] = Field(None, max_length=500)
    summary_en: Optional[str] = Field(None, max_length=800)
    content_zh: Optional[str] = None
    content_en: Optional[str] = None
    cover_image: Optional[str] = None
    category_id: int
    slug: Optional[str] = Field(None, max_length=200)
    is_published: Optional[bool] = False


class NewsUpdate(BaseModel):
    title_zh: Optional[str] = Field(None, max_length=200)
    title_en: Optional[str] = Field(None, max_length=200)
    summary_zh: Optional[str] = Field(None, max_length=500)
    summary_en: Optional[str] = Field(None, max_length=800)
    content_zh: Optional[str] = None
    content_en: Optional[str] = None
    cover_image: Optional[str] = None
    category_id: Optional[int] = None
    slug: Optional[str] = Field(None, max_length=200)
    is_published: Optional[bool] = None


class NewsResponse(BaseModel):
    id: int
    title_zh: str
    title_en: str
    summary_zh: Optional[str] = None
    summary_en: Optional[str] = None
    content_zh: Optional[str] = None
    content_en: Optional[str] = None
    cover_image: Optional[str] = None
    category_id: int
    slug: Optional[str] = None
    is_published: bool
    published_at: Optional[datetime] = None
    view_count: int
    created_by: Optional[int] = None
    updated_by: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class NewsListResponse(BaseModel):
    items: list[NewsResponse]
    total: int
    page: int
    page_size: int
