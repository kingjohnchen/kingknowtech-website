-- ============================================================
-- 醇香咖啡 — 初始化数据脚本
-- ============================================================

-- 1. 创建超级管理员（密码：Admin123456，bcrypt 哈希）
INSERT INTO admin_users (username, email, hashed_password, real_name, is_active, is_superuser)
VALUES (
    'admin',
    'admin@chunxiang.com',
    '$2b$12$LJ3m4ys3uz0DjMhiJjOdNOwGnBO1bYzMdLp0SvKjQxG',  -- Admin123456
    '超级管理员',
    TRUE,
    TRUE
);

-- 2. 创建系统内置角色
INSERT INTO roles (name, code, description, is_system) VALUES
    ('超级管理员', 'super_admin', '拥有所有权限', TRUE),
    ('内容编辑员', 'editor',       '管理产品、新闻、Banner 等内容', TRUE),
    ('加盟审核员', 'franchise_reviewer', '审核加盟申请', TRUE),
    ('门店管理员', 'store_admin',  '维护门店信息', TRUE);

-- 3. 创建权限
INSERT INTO permissions (code, name, module) VALUES
    -- 产品管理
    ('product:list',    '查看产品',   'product'),
    ('product:create',  '创建产品',   'product'),
    ('product:update',  '编辑产品',   'product'),
    ('product:delete',  '删除产品',   'product'),
    -- 分类管理
    ('category:list',   '查看分类',   'category'),
    ('category:create', '创建分类',   'category'),
    ('category:update', '编辑分类',   'category'),
    ('category:delete', '删除分类',   'category'),
    -- 新闻分类管理
    ('news_category:list',   '查看新闻分类', 'news_category'),
    ('news_category:create', '创建新闻分类', 'news_category'),
    ('news_category:update', '编辑新闻分类', 'news_category'),
    ('news_category:delete', '删除新闻分类', 'news_category'),
    -- 新闻管理
    ('news:list',       '查看新闻',   'news'),
    ('news:create',     '发布新闻',   'news'),
    ('news:update',     '编辑新闻',   'news'),
    ('news:delete',     '删除新闻',   'news'),
    -- 门店管理
    ('store:list',      '查看门店',   'store'),
    ('store:create',    '创建门店',   'store'),
    ('store:update',    '编辑门店',   'store'),
    ('store:delete',    '删除门店',   'store'),
    -- 加盟管理
    ('franchise:list',   '查看申请',   'franchise'),
    ('franchise:review', '审核申请',   'franchise'),
    ('franchise:export', '导出数据',   'franchise'),
    -- Banner 管理
    ('banner:list',     '查看轮播图', 'banner'),
    ('banner:create',   '创建轮播图', 'banner'),
    ('banner:update',   '编辑轮播图', 'banner'),
    ('banner:delete',   '删除轮播图', 'banner'),
    -- 招聘管理
    ('recruitment:list',   '查看职位', 'recruitment'),
    ('recruitment:create', '发布职位', 'recruitment'),
    ('recruitment:update', '编辑职位', 'recruitment'),
    ('recruitment:delete', '删除职位', 'recruitment'),
    -- 案例管理
    ('case:list',       '查看案例',   'case'),
    ('case:create',     '创建案例',   'case'),
    ('case:update',     '编辑案例',   'case'),
    ('case:delete',     '删除案例',   'case'),
    -- 发展历程管理
    ('milestone:list',   '查看历程', 'milestone'),
    ('milestone:create', '创建历程', 'milestone'),
    ('milestone:update', '编辑历程', 'milestone'),
    ('milestone:delete', '删除历程', 'milestone'),
    -- 校招管理
    ('campus:list',   '查看校招', 'campus'),
    ('campus:create', '创建校招', 'campus'),
    ('campus:update', '编辑校招', 'campus'),
    ('campus:delete', '删除校招', 'campus'),
    -- 用户管理
    ('user:list',       '查看用户',   'user'),
    ('user:create',     '创建用户',   'user'),
    ('user:update',     '编辑用户',   'user'),
    ('user:delete',     '删除用户',   'user'),
    -- 角色管理
    ('role:list',       '查看角色',   'role'),
    ('role:create',     '创建角色',   'role'),
    ('role:update',     '编辑角色',   'role'),
    ('role:delete',     '删除角色',   'role'),
    -- 数据看板
    ('dashboard:view',  '查看看板',   'dashboard'),
    -- 文件上传
    ('upload:image',    '上传图片',   'upload'),
    ('upload:file',     '上传文件',   'upload'),
    -- 站点配置
    ('config:list',     '查看配置',   'config'),
    ('config:update',   '修改配置',   'config'),
    -- 操作日志
    ('log:list',        '查看日志',   'log');

-- 4. 为超级管理员角色分配全部权限
INSERT INTO role_permissions (role_id, permission_id)
SELECT 1, id FROM permissions;

-- 5. 为内容编辑员角色分配内容相关权限
INSERT INTO role_permissions (role_id, permission_id)
SELECT 2, id FROM permissions
WHERE module IN ('product', 'category', 'news_category', 'news', 'banner', 'case', 'milestone', 'campus', 'upload', 'dashboard');

-- 6. 为加盟审核员角色分配加盟相关权限
INSERT INTO role_permissions (role_id, permission_id)
SELECT 3, id FROM permissions
WHERE module IN ('franchise', 'dashboard');

-- 7. 为门店管理员角色分配门店相关权限
INSERT INTO role_permissions (role_id, permission_id)
SELECT 4, id FROM permissions
WHERE module IN ('store', 'dashboard');

-- 8. 将超级管理员角色分配给 admin 用户
INSERT INTO user_roles (user_id, role_id) VALUES (1, 1);

-- 9. 初始化站点配置
INSERT INTO site_configs (key, value, description) VALUES
    ('site_name',         '醇香咖啡',             '网站名称'),
    ('site_name_en',      'Chunxiang Coffee',     '网站名称（英文）'),
    ('site_slogan',       '百年传承，匠心烘焙',       '品牌口号'),
    ('site_slogan_en',    'Century Heritage, Artisan Roasting', '品牌口号（英文）'),
    ('contact_phone',     '400-888-8888',          '联系电话'),
    ('contact_email',     'contact@chunxiang.com', '联系邮箱'),
    ('contact_address',   '上海市XX区XX路XX号',      '公司地址'),
    ('icp_number',        '沪ICP备XXXXXXXX号',      'ICP备案号'),
    ('logo_url',          '',                      '品牌 Logo URL'),
    ('favicon_url',       '',                      '网站 Favicon URL'),
    ('wechat_qrcode_url', '',                      '微信公众号二维码 URL'),
    ('weibo_url',         '',                      '微博链接');

-- 10. 创建示例产品分类
INSERT INTO product_categories (name_zh, name_en, sort_order) VALUES
    ('经典咖啡',   'Classic Coffee',   1),
    ('特调饮品',   'Specialty Drinks', 2),
    ('茶饮系列',   'Tea Series',       3),
    ('轻食甜点',   'Light Food',       4);

-- 11. 创建示例新闻分类
INSERT INTO news_categories (name_zh, name_en, sort_order) VALUES
    ('企业新闻', 'Company News',   1),
    ('行业资讯', 'Industry News',  2),
    ('品牌活动', 'Brand Events',   3);

-- 12. 创建示例校招时间线
INSERT INTO campus_timeline (stage_zh, stage_en, month, sort_order) VALUES
    ('网申阶段',     'Online Application', '3月-5月',  1),
    ('笔试/面试',    'Written Test / Interview', '5月-6月',  2),
    ('Offer 发放',   'Offer Release',  '7月-8月',  3),
    ('入职时间',     'Onboarding',     '9月',      4);
