from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    username: str = Field(..., min_length=1, max_length=50)
    email: Optional[str] = Field(None, max_length=100)
    password: str = Field(..., min_length=6, max_length=128)
    real_name: str = Field(..., max_length=50)
    avatar: Optional[str] = None
    is_active: bool = True
    is_superuser: bool = False
    role_ids: list[int] = []

class UserUpdate(BaseModel):
    email: Optional[str] = Field(None, max_length=100)
    password: Optional[str] = Field(None, min_length=6, max_length=128)
    real_name: Optional[str] = Field(None, max_length=50)
    avatar: Optional[str] = None
    is_active: Optional[bool] = None
    is_superuser: Optional[bool] = None
    role_ids: Optional[list[int]] = None

class RoleBrief(BaseModel):
    id: int
    name: str
    code: str
    model_config = {"from_attributes": True}

class UserResponse(BaseModel):
    id: int
    username: str
    email: Optional[str] = None
    real_name: str
    avatar: Optional[str] = None
    is_active: bool
    is_superuser: bool
    roles: list[RoleBrief] = []
    last_login_at: Optional[datetime] = None
    created_at: datetime
    model_config = {"from_attributes": True}

class UserListResponse(BaseModel):
    items: list[UserResponse]
    total: int
    page: int
    page_size: int
