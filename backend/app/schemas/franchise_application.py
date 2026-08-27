from pydantic import BaseModel, Field
from typing import Optional


class FranchiseApplicationCreate(BaseModel):
    applicant_name: str = Field(..., max_length=50)
    phone: str = Field(..., max_length=20)
    email: str = Field(..., max_length=100)
    city: str = Field(..., max_length=50)
    investment_budget: str = Field(..., max_length=30)
    message: Optional[str] = None


class FranchiseApplicationReview(BaseModel):
    status: str = Field(..., pattern="^(contacted|converted|rejected)$")
    remark: Optional[str] = None


class FranchiseApplicationUpdate(BaseModel):
    status: Optional[str] = Field(None, pattern="^(pending|contacted|converted|rejected)$")
    remark: Optional[str] = None


class FranchiseApplicationResponse(BaseModel):
    id: int
    applicant_name: str
    phone: str
    email: str
    city: str
    investment_budget: str
    message: Optional[str] = None
    status: str
    remark: Optional[str] = None
    reviewed_by: Optional[int] = None
    reviewed_at: Optional[str] = None
    created_at: str
    updated_at: str

    model_config = {"from_attributes": True}


class FranchiseApplicationListResponse(BaseModel):
    items: list[FranchiseApplicationResponse]
    total: int
    page: int
    page_size: int
