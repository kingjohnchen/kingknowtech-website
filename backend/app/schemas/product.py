from pydantic import BaseModel, Field
from typing import Optional
from decimal import Decimal
from datetime import datetime


class ProductCreate(BaseModel):
    name_zh: str = Field(..., max_length=100)
    name_en: str = Field(..., max_length=100)
    brief_zh: Optional[str] = Field(None, max_length=200)
    brief_en: Optional[str] = Field(None, max_length=400)
    category_id: int
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    price: Decimal = Field(..., max_digits=10, decimal_places=2)
    cover_image: Optional[str] = None
    is_featured: Optional[bool] = False
    sort_order: Optional[int] = 0
    is_active: Optional[bool] = True


class ProductUpdate(BaseModel):
    name_zh: Optional[str] = Field(None, max_length=100)
    name_en: Optional[str] = Field(None, max_length=100)
    brief_zh: Optional[str] = Field(None, max_length=200)
    brief_en: Optional[str] = Field(None, max_length=400)
    category_id: Optional[int] = None
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    price: Optional[Decimal] = Field(None, max_digits=10, decimal_places=2)
    cover_image: Optional[str] = None
    is_featured: Optional[bool] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None


class ProductResponse(BaseModel):
    id: int
    name_zh: str
    name_en: str
    brief_zh: Optional[str] = None
    brief_en: Optional[str] = None
    category_id: int
    description_zh: Optional[str] = None
    description_en: Optional[str] = None
    price: Decimal
    cover_image: Optional[str] = None
    is_featured: bool
    sort_order: int
    is_active: bool
    created_by: Optional[int] = None
    updated_by: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class ProductListResponse(BaseModel):
    items: list[ProductResponse]
    total: int
    page: int
    page_size: int
