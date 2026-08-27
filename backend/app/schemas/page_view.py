from pydantic import BaseModel


class PageViewStatsResponse(BaseModel):
    total_views: int
    total_visitors: int
    days: int
