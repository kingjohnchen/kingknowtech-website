-- ============================================================
-- 锦囊信息 — 初始化数据脚本
-- ============================================================

-- 1. 创建超级管理员（密码：Admin123456，bcrypt 哈希）
INSERT INTO admin_users (username, email, hashed_password, real_name, is_active, is_superuser)
VALUES (
    'admin',
    'admin@kingknow.com',
    '$2b$12$meXopC84NgN13aQb3F8Ie.0LpigShwlSnLxm.LQuUcccw5ILozM.K',  -- Admin123456
    '超级管理员',
    TRUE,
    TRUE
);

-- 2. 创建系统内置角色
INSERT INTO roles (name, code, description, is_system) VALUES
    ('超级管理员', 'super_admin', '拥有所有权限', TRUE),
    ('内容编辑员', 'editor',       '管理产品、新闻、Banner 等内容', TRUE),
    ('合作审核员', 'franchise_reviewer', '审核合作申请', TRUE),
    ('网点管理员', 'store_admin',  '维护网点信息', TRUE);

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
    -- 网点管理
    ('store:list',      '查看网点',   'store'),
    ('store:create',    '创建网点',   'store'),
    ('store:update',    '编辑网点',   'store'),
    ('store:delete',    '删除网点',   'store'),
    -- 合作管理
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

-- 6. 为合作审核员角色分配合作相关权限
INSERT INTO role_permissions (role_id, permission_id)
SELECT 3, id FROM permissions
WHERE module IN ('franchise', 'dashboard');

-- 7. 为网点管理员角色分配网点相关权限
INSERT INTO role_permissions (role_id, permission_id)
SELECT 4, id FROM permissions
WHERE module IN ('store', 'dashboard');

-- 8. 将超级管理员角色分配给 admin 用户
INSERT INTO user_roles (user_id, role_id) VALUES (1, 1);

-- 9. 初始化站点配置
INSERT INTO site_configs (key, value, description) VALUES
    ('site_name',         '锦囊信息',             '网站名称'),
    ('site_name_en',      'Kingknow Tech',     '网站名称（英文）'),
    ('site_slogan',       '技术驱动，智慧未来',       '品牌口号'),
    ('site_slogan_en',    'Tech-Driven, Smart Future', '品牌口号（英文）'),
    ('contact_phone',     '400-888-6666',          '联系电话'),
    ('contact_email',     'admin@jinnang.tech', '联系邮箱'),
    ('contact_address',   '上海市浦东新区张江高科技园区科苑路88号',      '公司地址'),
    ('beian_icp',         '浙ICP备2026013099号',    'ICP备案号'),
    ('beian_icp_url',     'https://beian.miit.gov.cn/#/Integrated/index', 'ICP备案查询链接'),
    ('beian_police',      '浙公网安备33020502001433号', '公安备案号'),
    ('beian_police_url',  'https://beian.mps.gov.cn/#/query/webSearch?code=33020502001433', '公安备案查询链接'),
    ('logo_url',          '',                      '品牌 Logo URL'),
    ('favicon_url',       '',                      '网站 Favicon URL'),
    ('wechat_qrcode_url', '',                      '微信公众号二维码 URL'),
    ('weibo_url',         '',                      '微博链接');

-- 10. 创建示例服务分类
INSERT INTO product_categories (name_zh, name_en, sort_order) VALUES
    ('数字化转型',     'Digital Transformation', 1),
    ('企业级物联网',       'Enterprise IoT',      2),
    ('光储充技术',     'Solar-Storage-Charging',   3),
    ('具身智能', 'Embodied Intelligence',  4),
    ('咨询服务',     'Consulting Services',       5);

-- 11. 创建示例新闻分类
INSERT INTO news_categories (name_zh, name_en, sort_order) VALUES
    ('企业新闻', 'Corporate News',   1),
    ('行业洞察', 'Industry Insights',2),
    ('技术动态', 'Tech Updates',     3);

-- 12. 创建示例产品（与前台 demoData.ts 保持一致）
INSERT INTO products (name_zh, name_en, brief_zh, brief_en, category_id, description_zh, price, is_featured, sort_order, is_active, created_by, updated_by) VALUES
    ('“速派电”充电', 'Super Electric Charge', '让补能更加智能，致力于构建高效、智能、覆盖广泛的充电网络', 'From strategy to execution', 1, '用户至上、智能、本分，成为用户最信赖的“电力快递员”', 0, TRUE, 1, TRUE, 1, 1),
    ('企业资源管理平台', 'ERP Platform', '一体化企业管理，让业务流程高效协同', 'Integrated management for efficient collaboration', 1, '面向中大型企业的数字化转型管理平台，覆盖财务、供应链、生产制造、人力资源等核心业务模块。', 199000, TRUE, 2, TRUE, 1, 1),
    ('企业级物联网平台', 'Enterprise IoT Platform', '连接设备与业务，释放数据价值', 'Connect devices and business, unlock data value', 2, '面向工业制造、楼宇园区、能源管理等场景的物联网平台，提供设备接入、数据采集、边缘计算、可视化监控与智能分析能力。', 158000, TRUE, 3, TRUE, 1, 1),
    ('工业物联网网关', 'Industrial IoT Gateway', '打通设备壁垒，实现互联互通', 'Bridge devices for seamless connectivity', 2, '支持多种工业协议的高性能边缘网关，实现设备数据采集、协议转换、边缘计算与安全传输。', 88000, TRUE, 4, TRUE, 1, 1),
    ('光储充一体化解决方案', 'Solar-Storage-Charging Solution', '清洁高效，构建绿色能源未来', 'Clean and efficient, building green energy future', 3, '整合光伏发电、储能系统与智能充电设施的一体化解决方案，助力企业降低用能成本、实现碳中和目标。', 58000, FALSE, 5, TRUE, 1, 1),
    ('智慧能源管理平台', 'Smart Energy Platform', '能耗可视可管，优化用能效率', 'Visualize and optimize energy consumption', 3, '面向园区、工厂与商业建筑的智慧能源管理平台，实现光伏发电监控、储能调度、充电管理与能耗分析。', 68000, FALSE, 6, TRUE, 1, 1),
    ('具身智能开发平台', 'Embodied Intelligence Platform', '让智能走进物理世界', 'Bring intelligence into the physical world', 4, '融合大模型、视觉感知与运动控制的具身智能开发平台，提供仿真训练、算法部署、场景适配与应用开发工具。', 280000, FALSE, 7, TRUE, 1, 1),
    ('智能机器人集成方案', 'Smart Robot Integration', '场景化机器人应用，提升作业效率', 'Scenario-based robotics for efficiency', 4, '面向巡检、物流、服务、制造等场景的具身智能机器人集成方案，提供机器人选型、系统集成、算法优化与运维服务。', 36000, FALSE, 8, TRUE, 1, 1);

-- 13. 创建示例新闻（与前台 demoData.ts 保持一致）
INSERT INTO news (title_zh, title_en, summary_zh, content_zh, category_id, slug, is_published, published_at, created_by, updated_by) VALUES
    ('锦囊信息荣获"2026年度优秀数字化转型服务商"', '', '在第十届中国企业数字化发展论坛上，锦囊信息凭借领先的技术实力与卓越的客户口碑，荣获"2026年度优秀数字化转型服务商"称号。', '<p>在第十届中国企业数字化发展论坛上，锦囊信息凭借领先的技术实力与卓越的客户口碑，荣获"2026年度优秀数字化转型服务商"称号。</p>', 1, 'best-digital-service-2026', TRUE, '2026-08-15', 1, 1),
    ('成都研发中心正式启用，强化西南区域服务能力', '', '锦囊信息成都研发中心在成都高新区正式揭牌启用，将重点投入物联网与人工智能技术研发，并为西南地区客户提供本地化服务。', '<p>锦囊信息成都研发中心在成都高新区正式揭牌启用，将重点投入物联网、人工智能与光储充技术等前沿技术研发。</p>', 3, 'chengdu-rd-center', TRUE, '2026-08-10', 1, 1),
    ('2026年中国企业数字化转型趋势洞察', '', '最新研究报告显示，2026年中国企业数字化投入持续增长，物联网、人工智能与数据要素成为转型的核心驱动力。', '<p>据行业研究机构发布的最新报告显示，2026年中国企业数字化转型投入持续增长，物联网、人工智能与数据要素成为转型的核心驱动力。</p>', 2, 'digital-trend-2026', TRUE, '2026-08-05', 1, 1),
    ('锦囊信息与华东理工大学达成产学研战略合作', '', '双方将在人工智能、具身智能技术人才培养与科研成果转化等领域展开深度合作，共建产学研创新平台。', '<p>锦囊信息与华东理工大学近日签署产学研战略合作协议，将在人工智能、具身智能、物联网技术人才培养等领域展开深度合作。</p>', 1, 'university-partnership', TRUE, '2026-07-28', 1, 1),
    ('新一代智能化产品家族隆重发布', '', '锦囊信息2026新品发布会在上海举行，推出涵盖具身智能开发、光储充管理与企业级物联网的多款新产品。', '<p>锦囊信息2026新品发布会在上海隆重举行，推出涵盖具身智能开发平台、智慧能源管理与企业级物联网的多款新产品与平台升级。</p>', 1, 'new-products-2026', TRUE, '2026-07-20', 1, 1);

-- 14. 创建示例网点（与前台 demoData.ts 保持一致）
INSERT INTO stores (name, address, phone, business_hours, province, city, district, is_active, created_by, updated_by) VALUES
    ('宁波总部', '浙江省宁波市江北区长兴路689弄21号10幢112室', '15858438256', '09:00-18:00', '浙江', '宁波', '江北区', TRUE, 1, 1),
    ('北京分公司', '北京市海淀区中关村软件园二期9号楼', '010-5888-6666', '09:00-18:00', '北京', '北京', '海淀区', FALSE, 1, 1),
    ('成都研发中心', '成都市高新区天府软件园C区12栋', '028-8888-6666', '09:00-18:00', '四川', '成都', '高新区', FALSE, 1, 1),
    ('杭州分公司', '杭州市余杭区未来科技城海创园5号楼', '0571-8888-6666', '09:00-18:00', '浙江', '杭州', '余杭区', FALSE, 1, 1),
    ('广州分公司', '广州市天河区珠江新城华夏路10号', '020-8888-6666', '09:00-18:00', '广东', '广州', '天河区', FALSE, 1, 1),
    ('深圳研发中心', '深圳市南山区科技园南区科苑南路15号', '0755-8888-6666', '09:00-18:00', '广东', '深圳', '南山区', FALSE, 1, 1);

-- 15. 创建示例校招时间线
INSERT INTO campus_timeline (stage_zh, stage_en, month, sort_order) VALUES
    ('网申阶段',     'Online Application', '3月-5月',  1),
    ('笔试/面试',    'Written Test / Interview', '5月-6月',  2),
    ('Offer 发放',   'Offer Release',  '7月-8月',  3),
    ('入职时间',     'Onboarding',     '9月',      4);
