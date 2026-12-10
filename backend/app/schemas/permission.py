from datetime import datetime
from pydantic import BaseModel


class PermissionResponse(BaseModel):
    id: int
    code: str
    name: str
    module: str
    created_at: datetime

    model_config = {"from_attributes": True}
