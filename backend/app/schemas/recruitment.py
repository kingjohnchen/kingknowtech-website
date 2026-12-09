from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
from decimal import Decimal


class RecruitmentCreate(BaseModel):
    title_zh: str = Field(..., max_length=100)
    title_en: str = Field(..., max_length=100)
    channel: str = Field(..., pattern="^(social|campus)$")
    job_type: str = Field(..., pattern="^(full_time|part_time)$")
    department: Optional[str] = Field(None, max_length=50)
    location: Optional[str] = Field(None, max_length=50)
    education: Optional[str] = Field(None, max_length=20)
    experience_years: Optional[int] = 0
    salary_min: Optional[Decimal] = Field(None, max_digits=10, decimal_places=2)
    salary_max: Optional[Decimal] = Field(None, max_digits=10, decimal_places=2)
    responsibilities_zh: Optional[str] = None
    responsibilities_en: Optional[str] = None
    requirements_zh: Optional[str] = None
    requirements_en: Optional[str] = None
    benefits_zh: Optional[str] = None
    benefits_en: Optional[str] = None
    is_active: Optional[bool] = True


class RecruitmentUpdate(BaseModel):
    title_zh: Optional[str] = Field(None, max_length=100)
    title_en: Optional[str] = Field(None, max_length=100)
    channel: Optional[str] = Field(None, pattern="^(social|campus)$")
    job_type: Optional[str] = Field(None, pattern="^(full_time|part_time)$")
    department: Optional[str] = Field(None, max_length=50)
    location: Optional[str] = Field(None, max_length=50)
    education: Optional[str] = Field(None, max_length=20)
    experience_years: Optional[int] = None
    salary_min: Optional[Decimal] = Field(None, max_digits=10, decimal_places=2)
    salary_max: Optional[Decimal] = Field(None, max_digits=10, decimal_places=2)
    responsibilities_zh: Optional[str] = None
    responsibilities_en: Optional[str] = None
    requirements_zh: Optional[str] = None
    requirements_en: Optional[str] = None
    benefits_zh: Optional[str] = None
    benefits_en: Optional[str] = None
    is_active: Optional[bool] = None


class RecruitmentResponse(BaseModel):
    id: int
    title_zh: str
    title_en: str
    channel: str
    job_type: str
    department: Optional[str] = None
    location: Optional[str] = None
    education: Optional[str] = None
    experience_years: int
    salary_min: Optional[Decimal] = None
    salary_max: Optional[Decimal] = None
    responsibilities_zh: Optional[str] = None
    responsibilities_en: Optional[str] = None
    requirements_zh: Optional[str] = None
    requirements_en: Optional[str] = None
    benefits_zh: Optional[str] = None
    benefits_en: Optional[str] = None
    is_active: bool
    created_by: Optional[int] = None
    updated_by: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class RecruitmentListResponse(BaseModel):
    items: list[RecruitmentResponse]
    total: int
    page: int
    page_size: int
