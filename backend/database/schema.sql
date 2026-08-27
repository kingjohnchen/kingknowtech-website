-- ============================================================
-- 醇香咖啡连锁企业网站 — 数据库建表脚本
-- 数据库：PostgreSQL 16
-- 版本：v1.1
-- 日期：2026-08-27
-- ============================================================

-- ============================================================
-- 1. 系统管理模块
-- ============================================================

-- 1.1 管理员用户表
CREATE TABLE admin_users (
    id              SERIAL PRIMARY KEY,
    username        VARCHAR(50)   NOT NULL,
    email           VARCHAR(100)  NOT NULL,
    hashed_password VARCHAR(255)  NOT NULL,
    real_name       VARCHAR(50)   NOT NULL,
    avatar          VARCHAR(500),
    is_active       BOOLEAN       NOT NULL DEFAULT TRUE,
    is_superuser    BOOLEAN       NOT NULL DEFAULT FALSE,
    is_deleted      BOOLEAN       NOT NULL DEFAULT FALSE,
    deleted_by      INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at      TIMESTAMP,
    last_login_at   TIMESTAMP,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_admin_users_username UNIQUE (username),
    CONSTRAINT uk_admin_users_email    UNIQUE (email)
);

COMMENT ON TABLE  admin_users              IS '管理员用户表';
COMMENT ON COLUMN admin_users.id           IS '主键';
COMMENT ON COLUMN admin_users.username     IS '登录用户名';
COMMENT ON COLUMN admin_users.email        IS '邮箱地址';
COMMENT ON COLUMN admin_users.hashed_password IS 'bcrypt 哈希密码';
COMMENT ON COLUMN admin_users.real_name    IS '真实姓名';
COMMENT ON COLUMN admin_users.avatar       IS '头像 URL';
COMMENT ON COLUMN admin_users.is_active    IS '是否启用';
COMMENT ON COLUMN admin_users.is_superuser IS '是否超级管理员';
COMMENT ON COLUMN admin_users.is_deleted   IS '软删除标记';
COMMENT ON COLUMN admin_users.last_login_at IS '最后登录时间';

-- 1.2 角色表
CREATE TABLE roles (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(50)  NOT NULL,
    code        VARCHAR(50)  NOT NULL,
    description VARCHAR(200),
    is_system   BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_roles_name UNIQUE (name),
    CONSTRAINT uk_roles_code UNIQUE (code)
);

COMMENT ON TABLE  roles           IS '角色表';
COMMENT ON COLUMN roles.id        IS '主键';
COMMENT ON COLUMN roles.name      IS '角色名称';
COMMENT ON COLUMN roles.code      IS '角色编码';
COMMENT ON COLUMN roles.is_system IS '是否系统内置角色（不可删除）';

-- 1.3 权限表
CREATE TABLE permissions (
    id         SERIAL PRIMARY KEY,
    code       VARCHAR(100) NOT NULL,
    name       VARCHAR(100) NOT NULL,
    module     VARCHAR(50)  NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_permissions_code UNIQUE (code)
);

COMMENT ON TABLE  permissions        IS '权限表';
COMMENT ON COLUMN permissions.id     IS '主键';
COMMENT ON COLUMN permissions.code   IS '权限编码（如 product:create）';
COMMENT ON COLUMN permissions.name   IS '权限名称';
COMMENT ON COLUMN permissions.module IS '所属模块';

-- 1.4 用户角色关联表
CREATE TABLE user_roles (
    user_id INT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    role_id INT NOT NULL REFERENCES roles(id)       ON DELETE CASCADE,

    PRIMARY KEY (user_id, role_id)
);

COMMENT ON TABLE user_roles         IS '用户角色关联表';
COMMENT ON COLUMN user_roles.user_id IS '用户 ID';
COMMENT ON COLUMN user_roles.role_id IS '角色 ID';

-- 1.5 角色权限关联表
CREATE TABLE role_permissions (
    role_id       INT NOT NULL REFERENCES roles(id)       ON DELETE CASCADE,
    permission_id INT NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,

    PRIMARY KEY (role_id, permission_id)
);

COMMENT ON TABLE role_permissions              IS '角色权限关联表';
COMMENT ON COLUMN role_permissions.role_id       IS '角色 ID';
COMMENT ON COLUMN role_permissions.permission_id IS '权限 ID';


-- ============================================================
-- 2. 内容管理模块
-- ============================================================

-- 2.1 产品分类表
CREATE TABLE product_categories (
    id         SERIAL PRIMARY KEY,
    name_zh    VARCHAR(100) NOT NULL,
    name_en    VARCHAR(100) NOT NULL,
    parent_id  INT          REFERENCES product_categories(id) ON DELETE SET NULL,
    sort_order INT          NOT NULL DEFAULT 0,
    is_active  BOOLEAN      NOT NULL DEFAULT TRUE,
    is_deleted BOOLEAN      NOT NULL DEFAULT FALSE,
    deleted_by INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  product_categories           IS '产品分类表';
COMMENT ON COLUMN product_categories.id        IS '主键';
COMMENT ON COLUMN product_categories.name_zh   IS '分类名称（中文）';
COMMENT ON COLUMN product_categories.name_en   IS '分类名称（英文）';
COMMENT ON COLUMN product_categories.parent_id IS '父分类 ID（支持二级分类）';
COMMENT ON COLUMN product_categories.sort_order IS '排序序号';
COMMENT ON COLUMN product_categories.is_deleted IS '软删除标记';

-- 2.2 产品表
CREATE TABLE products (
    id             SERIAL PRIMARY KEY,
    name_zh        VARCHAR(100)  NOT NULL,
    name_en        VARCHAR(100)  NOT NULL,
    brief_zh       VARCHAR(200),
    brief_en       VARCHAR(400),
    category_id    INT           NOT NULL REFERENCES product_categories(id) ON DELETE RESTRICT,
    description_zh TEXT,
    description_en TEXT,
    price          DECIMAL(10,2) NOT NULL,
    cover_image    VARCHAR(500),
    is_featured    BOOLEAN       NOT NULL DEFAULT FALSE,
    sort_order     INT           NOT NULL DEFAULT 0,
    is_active      BOOLEAN       NOT NULL DEFAULT TRUE,
    is_deleted     BOOLEAN       NOT NULL DEFAULT FALSE,
    deleted_by     INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at     TIMESTAMP,
    created_by     INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by     INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  products               IS '产品表';
COMMENT ON COLUMN products.id            IS '主键';
COMMENT ON COLUMN products.name_zh       IS '产品名称（中文）';
COMMENT ON COLUMN products.brief_zh      IS '简短描述（中文）';
COMMENT ON COLUMN products.brief_en      IS '简短描述（英文）';
COMMENT ON COLUMN products.category_id   IS '所属分类 ID';
COMMENT ON COLUMN products.price         IS '价格（元）';
COMMENT ON COLUMN products.is_featured   IS '是否招牌产品';
COMMENT ON COLUMN products.is_active     IS '是否上架';
COMMENT ON COLUMN products.is_deleted    IS '软删除标记';

-- 2.3 产品图片表
CREATE TABLE product_images (
    id         SERIAL PRIMARY KEY,
    product_id INT          NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    image_url  VARCHAR(500) NOT NULL,
    sort_order INT          NOT NULL DEFAULT 0,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  product_images            IS '产品图片表';
COMMENT ON COLUMN product_images.id         IS '主键';
COMMENT ON COLUMN product_images.product_id IS '所属产品 ID';
COMMENT ON COLUMN product_images.image_url  IS '图片 URL';

-- 2.4 新闻分类表
CREATE TABLE news_categories (
    id         SERIAL PRIMARY KEY,
    name_zh    VARCHAR(100) NOT NULL,
    name_en    VARCHAR(100) NOT NULL,
    sort_order INT          NOT NULL DEFAULT 0,
    is_active  BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  news_categories         IS '新闻分类表';
COMMENT ON COLUMN news_categories.id      IS '主键';
COMMENT ON COLUMN news_categories.name_zh IS '分类名称（中文）';
COMMENT ON COLUMN news_categories.name_en IS '分类名称（英文）';

-- 2.5 新闻表
CREATE TABLE news (
    id           SERIAL PRIMARY KEY,
    title_zh     VARCHAR(200) NOT NULL,
    title_en     VARCHAR(200) NOT NULL,
    summary_zh   VARCHAR(500),
    summary_en   VARCHAR(800),
    content_zh   TEXT,
    content_en   TEXT,
    cover_image  VARCHAR(500),
    category_id  INT          NOT NULL REFERENCES news_categories(id) ON DELETE RESTRICT,
    slug         VARCHAR(200),
    is_published BOOLEAN      NOT NULL DEFAULT FALSE,
    published_at TIMESTAMP,
    view_count   INT          NOT NULL DEFAULT 0,
    is_deleted   BOOLEAN      NOT NULL DEFAULT FALSE,
    deleted_by   INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at   TIMESTAMP,
    created_by   INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by   INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_news_slug UNIQUE (slug)
);

COMMENT ON TABLE  news               IS '新闻表';
COMMENT ON COLUMN news.id            IS '主键';
COMMENT ON COLUMN news.title_zh      IS '标题（中文）';
COMMENT ON COLUMN news.summary_zh    IS '摘要（中文）';
COMMENT ON COLUMN news.category_id   IS '所属分类 ID';
COMMENT ON COLUMN news.slug          IS 'SEO 友好 URL 标识';
COMMENT ON COLUMN news.is_published  IS '是否已发布';
COMMENT ON COLUMN news.view_count    IS '浏览次数';
COMMENT ON COLUMN news.is_deleted    IS '软删除标记';

-- 2.6 轮播图表
CREATE TABLE banners (
    id          SERIAL PRIMARY KEY,
    title_zh    VARCHAR(100) NOT NULL,
    title_en    VARCHAR(100) NOT NULL,
    subtitle_zh VARCHAR(200),
    subtitle_en VARCHAR(300),
    image_url   VARCHAR(500) NOT NULL,
    link_url    VARCHAR(500),
    position    VARCHAR(20)  NOT NULL CHECK (position IN ('home', 'product', 'news')),
    sort_order  INT          NOT NULL DEFAULT 0,
    is_active   BOOLEAN      NOT NULL DEFAULT TRUE,
    is_deleted  BOOLEAN      NOT NULL DEFAULT FALSE,
    deleted_by  INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at  TIMESTAMP,
    created_by  INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  banners              IS '轮播图表';
COMMENT ON COLUMN banners.id           IS '主键';
COMMENT ON COLUMN banners.title_zh     IS '标题（中文）';
COMMENT ON COLUMN banners.subtitle_zh  IS '副标题（中文）';
COMMENT ON COLUMN banners.image_url    IS '图片 URL';
COMMENT ON COLUMN banners.position     IS '展示位置：home/product/news';
COMMENT ON COLUMN banners.is_deleted   IS '软删除标记';

-- 2.7 案例表
CREATE TABLE cases (
    id             SERIAL PRIMARY KEY,
    title_zh       VARCHAR(100) NOT NULL,
    title_en       VARCHAR(100) NOT NULL,
    description_zh TEXT,
    description_en TEXT,
    cover_image    VARCHAR(500),
    slug           VARCHAR(200),
    sort_order     INT          NOT NULL DEFAULT 0,
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    is_deleted     BOOLEAN      NOT NULL DEFAULT FALSE,
    deleted_by     INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at     TIMESTAMP,
    created_by     INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by     INT          REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_cases_slug UNIQUE (slug)
);

COMMENT ON TABLE  cases            IS '案例表';
COMMENT ON COLUMN cases.id         IS '主键';
COMMENT ON COLUMN cases.title_zh   IS '案例标题（中文）';
COMMENT ON COLUMN cases.slug       IS 'SEO 友好 URL 标识';
COMMENT ON COLUMN cases.is_deleted IS '软删除标记';

-- 2.8 案例产品关联表
CREATE TABLE case_products (
    case_id    INT NOT NULL REFERENCES cases(id)    ON DELETE CASCADE,
    product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,

    PRIMARY KEY (case_id, product_id)
);

COMMENT ON TABLE case_products            IS '案例产品关联表';
COMMENT ON COLUMN case_products.case_id    IS '案例 ID';
COMMENT ON COLUMN case_products.product_id IS '产品 ID';

-- 2.9 案例图片表
CREATE TABLE case_images (
    id         SERIAL PRIMARY KEY,
    case_id    INT          NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
    image_url  VARCHAR(500) NOT NULL,
    sort_order INT          NOT NULL DEFAULT 0,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  case_images            IS '案例图片表';
COMMENT ON COLUMN case_images.id         IS '主键';
COMMENT ON COLUMN case_images.case_id    IS '所属案例 ID';
COMMENT ON COLUMN case_images.image_url  IS '图片 URL';


-- ============================================================
-- 3. 业务管理模块
-- ============================================================

-- 3.1 门店表
CREATE TABLE stores (
    id             SERIAL PRIMARY KEY,
    name           VARCHAR(100)  NOT NULL,
    address        VARCHAR(300)  NOT NULL,
    phone          VARCHAR(20),
    latitude       DECIMAL(10,7),
    longitude      DECIMAL(10,7),
    business_hours VARCHAR(100),
    province       VARCHAR(50),
    city           VARCHAR(50),
    district       VARCHAR(50),
    cover_image    VARCHAR(500),
    is_active      BOOLEAN       NOT NULL DEFAULT TRUE,
    is_deleted     BOOLEAN       NOT NULL DEFAULT FALSE,
    deleted_by     INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at     TIMESTAMP,
    created_by     INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by     INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  stores               IS '门店表';
COMMENT ON COLUMN stores.id            IS '主键';
COMMENT ON COLUMN stores.name          IS '门店名称';
COMMENT ON COLUMN stores.province      IS '省份';
COMMENT ON COLUMN stores.city          IS '城市';
COMMENT ON COLUMN stores.district      IS '区县';
COMMENT ON COLUMN stores.cover_image   IS '门店封面图';
COMMENT ON COLUMN stores.latitude      IS '纬度';
COMMENT ON COLUMN stores.longitude     IS '经度';
COMMENT ON COLUMN stores.is_active     IS '是否营业中';
COMMENT ON COLUMN stores.is_deleted    IS '软删除标记';

-- 3.2 加盟申请表
CREATE TABLE franchise_applications (
    id                SERIAL PRIMARY KEY,
    applicant_name    VARCHAR(50)   NOT NULL,
    phone             VARCHAR(20)   NOT NULL,
    email             VARCHAR(100)  NOT NULL,
    city              VARCHAR(50)   NOT NULL,
    investment_budget VARCHAR(30)   NOT NULL,
    message           TEXT,
    status            VARCHAR(20)   NOT NULL DEFAULT 'pending'
                                    CHECK (status IN ('pending', 'contacted', 'converted', 'rejected')),
    remark            TEXT,
    reviewed_by       INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    reviewed_at       TIMESTAMP,
    is_deleted        BOOLEAN       NOT NULL DEFAULT FALSE,
    deleted_by        INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at        TIMESTAMP,
    created_at        TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  franchise_applications                  IS '加盟申请表';
COMMENT ON COLUMN franchise_applications.id               IS '主键';
COMMENT ON COLUMN franchise_applications.applicant_name   IS '申请人姓名';
COMMENT ON COLUMN franchise_applications.phone            IS '联系电话';
COMMENT ON COLUMN franchise_applications.email            IS '邮箱（必填）';
COMMENT ON COLUMN franchise_applications.investment_budget IS '投资预算范围';
COMMENT ON COLUMN franchise_applications.status           IS '状态：pending=待审核/contacted=已联系/converted=已成交/rejected=已拒绝';

-- 3.3 招聘表
CREATE TABLE recruitments (
    id                 SERIAL PRIMARY KEY,
    title_zh           VARCHAR(100)  NOT NULL,
    title_en           VARCHAR(100)  NOT NULL,
    channel            VARCHAR(20)   NOT NULL CHECK (channel IN ('social', 'campus')),
    job_type           VARCHAR(20)   NOT NULL CHECK (job_type IN ('full_time', 'part_time')),
    department         VARCHAR(50),
    location           VARCHAR(50),
    education          VARCHAR(20),
    experience_years   INT           DEFAULT 0,
    salary_min         DECIMAL(10,2),
    salary_max         DECIMAL(10,2),
    responsibilities_zh TEXT,
    responsibilities_en TEXT,
    requirements_zh    TEXT,
    requirements_en    TEXT,
    benefits_zh        TEXT,
    benefits_en        TEXT,
    is_active          BOOLEAN       NOT NULL DEFAULT TRUE,
    is_deleted         BOOLEAN       NOT NULL DEFAULT FALSE,
    deleted_by         INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    deleted_at         TIMESTAMP,
    created_by         INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    updated_by         INT           REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at         TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at         TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  recruitments                   IS '招聘表';
COMMENT ON COLUMN recruitments.id                IS '主键';
COMMENT ON COLUMN recruitments.title_zh          IS '职位名称（中文）';
COMMENT ON COLUMN recruitments.channel           IS '招聘渠道：social=社招/campus=校招';
COMMENT ON COLUMN recruitments.job_type          IS '职位类型：full_time=全职/part_time=兼职';
COMMENT ON COLUMN recruitments.responsibilities_zh IS '岗位职责（中文）';
COMMENT ON COLUMN recruitments.requirements_zh   IS '任职要求（中文）';
COMMENT ON COLUMN recruitments.benefits_zh       IS '福利待遇（中文）';
COMMENT ON COLUMN recruitments.salary_min        IS '薪资下限（元/月）';
COMMENT ON COLUMN recruitments.salary_max        IS '薪资上限（元/月）';
COMMENT ON COLUMN recruitments.is_deleted        IS '软删除标记';

-- 3.4 发展历程表
CREATE TABLE milestones (
    id             SERIAL PRIMARY KEY,
    event_date     VARCHAR(20)  NOT NULL,
    title_zh       VARCHAR(100) NOT NULL,
    title_en       VARCHAR(100) NOT NULL,
    description_zh TEXT,
    description_en TEXT,
    image_url      VARCHAR(500),
    sort_order     INT          NOT NULL DEFAULT 0,
    is_active      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  milestones             IS '发展历程表';
COMMENT ON COLUMN milestones.id          IS '主键';
COMMENT ON COLUMN milestones.event_date  IS '年份/日期';
COMMENT ON COLUMN milestones.title_zh    IS '标题（中文）';
COMMENT ON COLUMN milestones.image_url   IS '配图 URL';

-- 3.5 校招时间线表
CREATE TABLE campus_timeline (
    id         SERIAL PRIMARY KEY,
    stage_zh   VARCHAR(100) NOT NULL,
    stage_en   VARCHAR(100) NOT NULL,
    month      VARCHAR(50),
    sort_order INT          NOT NULL DEFAULT 0,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  campus_timeline           IS '校招时间线表';
COMMENT ON COLUMN campus_timeline.id        IS '主键';
COMMENT ON COLUMN campus_timeline.stage_zh  IS '阶段名称（中文）';
COMMENT ON COLUMN campus_timeline.month     IS '时间段';

-- 3.6 校招项目表
CREATE TABLE campus_projects (
    id          SERIAL PRIMARY KEY,
    title_zh    VARCHAR(100) NOT NULL,
    title_en    VARCHAR(100) NOT NULL,
    content_zh  TEXT,
    content_en  TEXT,
    cover_image VARCHAR(500),
    sort_order  INT          NOT NULL DEFAULT 0,
    is_active   BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  campus_projects            IS '校招项目表';
COMMENT ON COLUMN campus_projects.id         IS '主键';
COMMENT ON COLUMN campus_projects.title_zh   IS '项目名称（中文）';
COMMENT ON COLUMN campus_projects.content_zh IS '项目内容（中文）';


-- ============================================================
-- 4. 系统运维模块
-- ============================================================

-- 4.1 操作日志表
CREATE TABLE operation_logs (
    id          SERIAL PRIMARY KEY,
    user_id     INT          NOT NULL REFERENCES admin_users(id) ON DELETE RESTRICT,
    action      VARCHAR(50)  NOT NULL,
    target_type VARCHAR(50)  NOT NULL,
    target_id   INT,
    detail      JSONB,
    ip_address  VARCHAR(45),
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  operation_logs             IS '操作日志表';
COMMENT ON COLUMN operation_logs.id          IS '主键';
COMMENT ON COLUMN operation_logs.user_id     IS '操作人 ID';
COMMENT ON COLUMN operation_logs.action      IS '操作类型：create/update/delete';
COMMENT ON COLUMN operation_logs.target_type IS '操作对象类型';
COMMENT ON COLUMN operation_logs.detail      IS '变更详情（JSON）';

-- 4.2 站点配置表
CREATE TABLE site_configs (
    id          SERIAL PRIMARY KEY,
    key         VARCHAR(100) NOT NULL,
    value       TEXT,
    description VARCHAR(200),
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_site_configs_key UNIQUE (key)
);

COMMENT ON TABLE  site_configs             IS '站点配置表';
COMMENT ON COLUMN site_configs.id          IS '主键';
COMMENT ON COLUMN site_configs.key         IS '配置键';
COMMENT ON COLUMN site_configs.value       IS '配置值';
COMMENT ON COLUMN site_configs.description IS '配置说明';

-- 4.3 页面访问记录表
CREATE TABLE page_views (
    id         BIGSERIAL    PRIMARY KEY,
    session_id VARCHAR(64),
    page_path  VARCHAR(500) NOT NULL,
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    visited_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE  page_views             IS '页面访问记录表';
COMMENT ON COLUMN page_views.id          IS '主键';
COMMENT ON COLUMN page_views.session_id  IS '会话标识';
COMMENT ON COLUMN page_views.page_path   IS '页面路径';
COMMENT ON COLUMN page_views.ip_address  IS '访问 IP';
COMMENT ON COLUMN page_views.visited_at  IS '访问时间';


-- ============================================================
-- 5. 索引
-- ============================================================

-- 产品相关索引
CREATE INDEX idx_products_category_id  ON products (category_id);
CREATE INDEX idx_products_is_active    ON products (is_active) WHERE is_deleted = FALSE;
CREATE INDEX idx_products_featured     ON products (id) WHERE is_featured = TRUE AND is_active = TRUE AND is_deleted = FALSE;
CREATE INDEX idx_products_sort         ON products (sort_order, id DESC);

-- 产品分类索引
CREATE INDEX idx_product_categories_parent ON product_categories (parent_id);

-- 产品图片索引
CREATE INDEX idx_product_images_product_id ON product_images (product_id);

-- 新闻分类索引
CREATE INDEX idx_news_categories_sort ON news_categories (sort_order) WHERE is_active = TRUE;

-- 新闻相关索引
CREATE INDEX idx_news_category_published ON news (category_id, is_published, published_at DESC);
CREATE INDEX idx_news_is_deleted         ON news (is_deleted) WHERE is_deleted = FALSE;
CREATE INDEX idx_news_slug               ON news (slug) WHERE slug IS NOT NULL;

-- 门店相关索引
CREATE INDEX idx_stores_province_city ON stores (province, city, is_active) WHERE is_deleted = FALSE;
CREATE INDEX idx_stores_is_active     ON stores (is_active) WHERE is_deleted = FALSE;

-- 加盟申请索引
CREATE INDEX idx_franchise_status          ON franchise_applications (status);
CREATE INDEX idx_franchise_created_at      ON franchise_applications (created_at DESC);
CREATE INDEX idx_franchise_phone_created   ON franchise_applications (phone, created_at);

-- 轮播图索引
CREATE INDEX idx_banners_position ON banners (position, is_active, sort_order) WHERE is_deleted = FALSE;

-- 招聘索引
CREATE INDEX idx_recruitments_channel ON recruitments (channel, is_active) WHERE is_deleted = FALSE;
CREATE INDEX idx_recruitments_job_type ON recruitments (job_type, is_active) WHERE is_deleted = FALSE;

-- 案例索引
CREATE INDEX idx_cases_sort  ON cases (sort_order, id DESC) WHERE is_deleted = FALSE;
CREATE INDEX idx_cases_slug  ON cases (slug) WHERE slug IS NOT NULL;

-- 案例产品关联索引
CREATE INDEX idx_case_products_product_id ON case_products (product_id);

-- 案例图片索引
CREATE INDEX idx_case_images_case_id ON case_images (case_id);

-- 发展历程索引
CREATE INDEX idx_milestones_sort ON milestones (sort_order, event_date) WHERE is_active = TRUE;

-- 操作日志索引
CREATE INDEX idx_logs_user_id    ON operation_logs (user_id);
CREATE INDEX idx_logs_created_at ON operation_logs (created_at DESC);
CREATE INDEX idx_logs_target     ON operation_logs (target_type, target_id);

-- 页面访问记录索引
CREATE INDEX idx_page_views_visited_at ON page_views (visited_at DESC);
CREATE INDEX idx_page_views_session    ON page_views (session_id);
CREATE INDEX idx_page_views_path       ON page_views (page_path, visited_at DESC);
