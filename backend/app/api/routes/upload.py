from fastapi import APIRouter, UploadFile, File, HTTPException, status
from pathlib import Path
import uuid
from datetime import datetime

router = APIRouter()

UPLOAD_BASE = Path("/app/uploads/images")
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB

ALLOWED_TYPES = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/gif": ".gif",
    "image/webp": ".webp",
}


@router.post("/image")
async def upload_image(file: UploadFile = File(...)):
    content_type = file.content_type or ""
    if content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="不支持的图片格式，仅支持 JPG、PNG、GIF、WebP",
        )

    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="文件大小超过限制（最大 5MB）",
        )

    now = datetime.now()
    date_dir = UPLOAD_BASE / now.strftime("%Y/%m")
    date_dir.mkdir(parents=True, exist_ok=True)

    ext = ALLOWED_TYPES[content_type]
    filename = f"{uuid.uuid4().hex}{ext}"
    filepath = date_dir / filename

    with open(filepath, "wb") as f:
        f.write(content)

    url = f"/uploads/images/{now.strftime('%Y/%m')}/{filename}"
    return {"url": url, "filename": filename}
