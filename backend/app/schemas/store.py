from pydantic import BaseModel, Field
from typing import Optional
from decimal import Decimal
from datetime import datetime


class StoreCreate(BaseModel):
    name: str = Field(..., max_length=100)
    address: str = Field(..., max_length=300)
    phone: Optional[str] = Field(None, max_length=20)
    latitude: Optional[Decimal] = Field(None, max_digits=10, decimal_places=7)
    longitude: Optional[Decimal] = Field(None, max_digits=10, decimal_places=7)
    business_hours: Optional[str] = Field(None, max_length=100)
    province: Optional[str] = Field(None, max_length=50)
    city: Optional[str] = Field(None, max_length=50)
    district: Optional[str] = Field(None, max_length=50)
    cover_image: Optional[str] = Field(None, max_length=500)
    is_active: Optional[bool] = True


class StoreUpdate(BaseModel):
    name: Optional[str] = Field(None, max_length=100)
    address: Optional[str] = Field(None, max_length=300)
    phone: Optional[str] = Field(None, max_length=20)
    latitude: Optional[Decimal] = Field(None, max_digits=10, decimal_places=7)
    longitude: Optional[Decimal] = Field(None, max_digits=10, decimal_places=7)
    business_hours: Optional[str] = Field(None, max_length=100)
    province: Optional[str] = Field(None, max_length=50)
    city: Optional[str] = Field(None, max_length=50)
    district: Optional[str] = Field(None, max_length=50)
    cover_image: Optional[str] = Field(None, max_length=500)
    is_active: Optional[bool] = None


class StoreResponse(BaseModel):
    id: int
    name: str
    address: str
    phone: Optional[str] = None
    latitude: Optional[Decimal] = None
    longitude: Optional[Decimal] = None
    business_hours: Optional[str] = None
    province: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    cover_image: Optional[str] = None
    is_active: bool
    created_by: Optional[int] = None
    updated_by: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class StoreListResponse(BaseModel):
    items: list[StoreResponse]
    total: int
    page: int
    page_size: int
