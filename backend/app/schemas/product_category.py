from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class ProductCategoryCreate(BaseModel):
    name_zh: str = Field(..., max_length=100)
    name_en: str = Field(..., max_length=100)
    parent_id: Optional[int] = None
    sort_order: Optional[int] = 0
    is_active: Optional[bool] = True


class ProductCategoryUpdate(BaseModel):
    name_zh: Optional[str] = Field(None, max_length=100)
    name_en: Optional[str] = Field(None, max_length=100)
    parent_id: Optional[int] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None


class ProductCategoryResponse(BaseModel):
    id: int
    name_zh: str
    name_en: str
    parent_id: Optional[int] = None
    sort_order: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
