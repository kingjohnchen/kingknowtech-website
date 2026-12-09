from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class CaseCreate(BaseModel):
    title_zh: str = Field(..., max_length=100)
    title_en: str = Field(..., max_length=100)
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    cover_image: Optional[str] = None
    slug: Optional[str] = Field(None, max_length=200)
    sort_order: Optional[int] = 0
    is_active: Optional[bool] = True
    product_ids: Optional[list[int]] = []


class CaseUpdate(BaseModel):
    title_zh: Optional[str] = Field(None, max_length=100)
    title_en: Optional[str] = Field(None, max_length=100)
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    cover_image: Optional[str] = None
    slug: Optional[str] = Field(None, max_length=200)
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None
    product_ids: Optional[list[int]] = None


class CaseResponse(BaseModel):
    id: int
    title_zh: str
    title_en: str
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    cover_image: Optional[str] = None
    slug: Optional[str] = None
    sort_order: int
    is_active: bool
    created_by: Optional[int] = None
    updated_by: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class CaseListResponse(BaseModel):
    items: list[CaseResponse]
    total: int
    page: int
    page_size: int
