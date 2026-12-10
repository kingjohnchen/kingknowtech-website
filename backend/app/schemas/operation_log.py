from datetime import datetime
from pydantic import BaseModel
from typing import Optional


class OperationLogResponse(BaseModel):
    id: int
    user_id: int
    action: str
    target_type: str
    target_id: Optional[int] = None
    detail: Optional[dict] = None
    ip_address: Optional[str] = None
    created_at: datetime

    model_config = {"from_attributes": True}


class OperationLogListResponse(BaseModel):
    items: list[OperationLogResponse]
    total: int
    page: int
    page_size: int
