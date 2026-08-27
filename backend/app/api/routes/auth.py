from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime, timedelta

from app.core.config import settings
from app.core.security import verify_password, create_access_token, create_refresh_token, hash_password
from app.core.database import get_db
from app.models.admin_user import AdminUser
from app.schemas.auth import LoginRequest, LoginResponse, RefreshTokenRequest

router = APIRouter()


@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(AdminUser).where(
            AdminUser.username == request.username,
            AdminUser.is_deleted == False,
            AdminUser.is_active == True,
        )
    )
    user = result.scalar_one_or_none()

    if not user or not verify_password(request.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="用户名或密码错误",
        )

    user.last_login_at = datetime.utcnow()
    await db.commit()

    access_token = create_access_token(data={"sub": str(user.id)})
    refresh_token = create_refresh_token(data={"sub": str(user.id)})

    return LoginResponse(
        accessToken=access_token,
        refreshToken=refresh_token,
        user={
            "id": user.id,
            "username": user.username,
            "realName": user.real_name,
            "avatar": user.avatar,
        },
    )


@router.post("/refresh", response_model=LoginResponse)
async def refresh_token(request: RefreshTokenRequest, db: AsyncSession = Depends(get_db)):
    from app.core.security import decode_token

    payload = decode_token(request.refreshToken)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="无效的刷新令牌",
        )

    user_id = int(payload.get("sub"))
    result = await db.execute(
        select(AdminUser).where(
            AdminUser.id == user_id,
            AdminUser.is_deleted == False,
            AdminUser.is_active == True,
        )
    )
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="用户不存在或已被禁用",
        )

    access_token = create_access_token(data={"sub": str(user.id)})
    refresh_token = create_refresh_token(data={"sub": str(user.id)})

    return LoginResponse(
        accessToken=access_token,
        refreshToken=refresh_token,
        user={
            "id": user.id,
            "username": user.username,
            "realName": user.real_name,
            "avatar": user.avatar,
        },
    )


@router.post("/logout")
async def logout():
    return {"message": "登出成功"}
