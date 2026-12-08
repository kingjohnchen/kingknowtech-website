from fastapi import APIRouter

from app.api.routes import (
    auth,
    users,
    roles,
    permissions,
    products,
    product_categories,
    news,
    news_categories,
    banners,
    stores,
    franchise_applications,
    recruitments,
    cases,
    milestones,
    campus_timeline,
    campus_projects,
    site_configs,
    operation_logs,
    page_views,
    upload,
)

router = APIRouter()

router.include_router(auth.router, prefix="/auth", tags=["认证"])
router.include_router(users.router, prefix="/users", tags=["用户管理"])
router.include_router(roles.router, prefix="/roles", tags=["角色管理"])
router.include_router(permissions.router, prefix="/permissions", tags=["权限管理"])
router.include_router(product_categories.router, prefix="/product-categories", tags=["服务分类"])
router.include_router(products.router, prefix="/products", tags=["产品管理"])
router.include_router(news_categories.router, prefix="/news-categories", tags=["新闻分类"])
router.include_router(news.router, prefix="/news", tags=["新闻管理"])
router.include_router(banners.router, prefix="/banners", tags=["轮播图管理"])
router.include_router(stores.router, prefix="/stores", tags=["网点管理"])
router.include_router(franchise_applications.router, prefix="/franchise-applications", tags=["合作管理"])
router.include_router(recruitments.router, prefix="/recruitments", tags=["招聘管理"])
router.include_router(cases.router, prefix="/cases", tags=["案例管理"])
router.include_router(milestones.router, prefix="/milestones", tags=["发展历程"])
router.include_router(campus_timeline.router, prefix="/campus-timeline", tags=["校招时间线"])
router.include_router(campus_projects.router, prefix="/campus-projects", tags=["校招项目"])
router.include_router(site_configs.router, prefix="/site-configs", tags=["站点配置"])
router.include_router(operation_logs.router, prefix="/operation-logs", tags=["操作日志"])
router.include_router(page_views.router, prefix="/page-views", tags=["页面访问"])
router.include_router(upload.router, prefix="/upload", tags=["文件上传"])
