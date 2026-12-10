from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str = Field(..., min_length=1, max_length=50, description="用户名")
    password: str = Field(..., min_length=6, max_length=128, description="密码")


class RefreshTokenRequest(BaseModel):
    refreshToken: str = Field(..., description="刷新令牌")


class UserInfo(BaseModel):
    id: int
    username: str
    realName: str
    avatar: str | None = None


class LoginResponse(BaseModel):
    accessToken: str
    refreshToken: str
    user: UserInfo
    permissions: list[str] = []
