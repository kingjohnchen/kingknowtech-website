import os
import uuid
from datetime import datetime
from pathlib import Path

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status

from app.api.deps import require_permission
from app.models.admin_user import AdminUser
from app.schemas.upload import UploadResponse

router = APIRouter()

UPLOAD_ROOT = Path(os.getenv("UPLOAD_DIR", "uploads"))
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB

IMAGE_EXTENSIONS = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/gif": ".gif",
    "image/webp": ".webp",
}
FILE_EXTENSIONS = {
    "application/pdf": ".pdf",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "application/vnd.ms-excel": ".xls",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
}


def _save(
    content: bytes,
    content_type: str,
    extensions: dict[str, str],
    category: str,
) -> UploadResponse:
    now = datetime.now()
    date_path = now.strftime("%Y/%m")
    target_dir = UPLOAD_ROOT / category / date_path
    target_dir.mkdir(parents=True, exist_ok=True)

    filename = f"{uuid.uuid4().hex}{extensions[content_type]}"
    with open(target_dir / filename, "wb") as f:
        f.write(content)

    return UploadResponse(
        url=f"/uploads/{category}/{date_path}/{filename}",
        filename=filename,
        size=len(content),
        content_type=content_type,
    )


@router.post("/image", response_model=UploadResponse)
async def upload_image(
    file: UploadFile = File(...),
    current_user: AdminUser = Depends(require_permission("upload:image")),
):
    content_type = file.content_type or ""
    if content_type not in IMAGE_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="不支持的图片格式，仅支持 JPG、PNG、GIF、WebP",
        )

    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="文件大小超过限制（最大 10MB）",
        )

    return _save(content, content_type, IMAGE_EXTENSIONS, "images")


@router.post("/file", response_model=UploadResponse)
async def upload_file(
    file: UploadFile = File(...),
    current_user: AdminUser = Depends(require_permission("upload:file")),
):
    content_type = file.content_type or ""
    if content_type not in FILE_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="不支持的文件格式，仅支持 PDF、Word、Excel",
        )

    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="文件大小超过限制（最大 10MB）",
        )

    return _save(content, content_type, FILE_EXTENSIONS, "files")
