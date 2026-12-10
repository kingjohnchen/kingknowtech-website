from datetime import datetime
from pydantic import BaseModel, Field
from typing import Optional


class CampusTimelineCreate(BaseModel):
    stage_zh: str = Field(..., max_length=100)
    stage_en: str = Field(..., max_length=100)
    month: Optional[str] = Field(None, max_length=50)
    sort_order: Optional[int] = 0


class CampusTimelineUpdate(BaseModel):
    stage_zh: Optional[str] = Field(None, max_length=100)
    stage_en: Optional[str] = Field(None, max_length=100)
    month: Optional[str] = Field(None, max_length=50)
    sort_order: Optional[int] = None


class CampusTimelineResponse(BaseModel):
    id: int
    stage_zh: str
    stage_en: str
    month: Optional[str] = None
    sort_order: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
