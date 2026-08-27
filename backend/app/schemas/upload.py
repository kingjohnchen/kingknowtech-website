from pydantic import BaseModel


class UploadResponse(BaseModel):
    url: str
    filename: str
    size: int
    content_type: str
