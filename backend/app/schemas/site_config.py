from pydantic import BaseModel, Field
from typing import Optional


class SiteConfigUpdate(BaseModel):
    key: str = Field(..., max_length=100)
    value: Optional[str] = None


class SiteConfigResponse(BaseModel):
    id: int
    key: str
    value: Optional[str] = None
    description: Optional[str] = None
    updated_at: str

    model_config = {"from_attributes": True}
