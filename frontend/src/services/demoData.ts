import type { Product, ProductCategory, News, NewsCategory, Store, CaseItem, Recruitment, Banner, Milestone } from './types'

export const demoBanners: Banner[] = [
  {
    id: 1,
    title_zh: '技术驱动，智慧未来',
    title_en: 'Tech-Driven, Smart Future',
    subtitle_zh: '锦囊信息，专业的数字化转型与智能技术咨询服务商',
    subtitle_en: 'Kingknow Tech, professional digital & intelligent technology consulting',
    image_url: '',
    link_url: '/products',
    link_text_zh: '探索服务',
    link_text_en: 'Explore Services',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 2,
    title_zh: '深耕信息咨询五年',
    title_en: '5 Years of IT Consulting',
    subtitle_zh: '了解我们的发展历程',
    subtitle_en: 'Discover our journey',
    image_url: '',
    link_url: '/about',
    link_text_zh: '了解我们',
    link_text_en: 'Learn More',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 3,
    title_zh: '携手共创数字未来',
    title_en: 'Join Our Digital Future',
    subtitle_zh: '5年专业积累，50+行业案例，期待与您合作',
    subtitle_en: '5 years of expertise, 50+ cases, welcome to partner',
    image_url: '',
    link_url: '/franchise',
    link_text_zh: '了解合作',
    link_text_en: 'Learn Partnership',
    sort_order: 3,
    is_active: true,
  },
]

export const demoCategories: ProductCategory[] = [
  { id: 1, name_zh: '数字化转型', name_en: 'Digital Transformation', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 1, is_active: true },
  { id: 2, name_zh: '企业级物联网', name_en: 'Enterprise IoT', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 2, is_active: true },
  { id: 3, name_zh: '光储充技术', name_en: 'Solar-Storage-Charging', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 3, is_active: true },
  { id: 4, name_zh: '具身智能', name_en: 'Embodied Intelligence', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 4, is_active: true },
  { id: 5, name_zh: '咨询服务', name_en: 'Consulting Services', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 5, is_active: true },
]

export const demoProducts: Product[] = [
  { id: 1, name_zh: '“速派电”充电', name_en: 'Super Electric Charge', brief_zh: '让补能更加智能，致力于构建高效、智能、覆盖广泛的充电网络', brief_en: 'From strategy to execution', description_zh: '用户至上、智能、本分，成为用户最信赖的“电力快递员”', description_en: '', price: 0, cover_image: '', category_id: 1, is_featured: true, is_active: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 2, name_zh: '企业资源管理平台', name_en: 'ERP Platform', brief_zh: '一体化企业管理，让业务流程高效协同', brief_en: 'Integrated management for efficient collaboration', description_zh: '面向中大型企业的数字化转型管理平台，覆盖财务、供应链、生产制造、人力资源等核心业务模块，支持灵活配置与快速实施，帮助企业实现业务流程数字化与精细化管理。', description_en: '', price: 199000, cover_image: '', category_id: 1, is_featured: true, is_active: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 3, name_zh: '企业级物联网平台', name_en: 'Enterprise IoT Platform', brief_zh: '连接设备与业务，释放数据价值', brief_en: 'Connect devices and business, unlock data value', description_zh: '面向工业制造、楼宇园区、能源管理等场景的物联网平台，提供设备接入、数据采集、边缘计算、可视化监控与智能分析能力，帮助企业构建全要素感知与智能决策体系。', description_en: '', price: 158000, cover_image: '', category_id: 2, is_featured: true, is_active: true, sort_order: 3, created_at: '', updated_at: '' },
  { id: 4, name_zh: '工业物联网网关', name_en: 'Industrial IoT Gateway', brief_zh: '打通设备壁垒，实现互联互通', brief_en: 'Bridge devices for seamless connectivity', description_zh: '支持多种工业协议的高性能边缘网关，实现设备数据采集、协议转换、边缘计算与安全传输，广泛应用于智能制造、智慧工厂等工业物联网场景。', description_en: '', price: 88000, cover_image: '', category_id: 2, is_featured: true, is_active: true, sort_order: 4, created_at: '', updated_at: '' },
  { id: 5, name_zh: '光储充一体化解决方案', name_en: 'Solar-Storage-Charging Solution', brief_zh: '清洁高效，构建绿色能源未来', brief_en: 'Clean and efficient, building green energy future', description_zh: '整合光伏发电、储能系统与智能充电设施的一体化解决方案，提供方案设计、设备选型、系统集成与运营管理服务，助力企业降低用能成本、实现碳中和目标。', description_en: '', price: 58000, cover_image: '', category_id: 3, is_featured: false, is_active: true, sort_order: 5, created_at: '', updated_at: '' },
  { id: 6, name_zh: '智慧能源管理平台', name_en: 'Smart Energy Platform', brief_zh: '能耗可视可管，优化用能效率', brief_en: 'Visualize and optimize energy consumption', description_zh: '面向园区、工厂与商业建筑的智慧能源管理平台，实现光伏发电监控、储能调度、充电管理与能耗分析，通过AI算法优化用能策略，降低综合能源成本。', description_en: '', price: 68000, cover_image: '', category_id: 3, is_featured: false, is_active: true, sort_order: 6, created_at: '', updated_at: '' },
  { id: 7, name_zh: '具身智能开发平台', name_en: 'Embodied Intelligence Platform', brief_zh: '让智能走进物理世界', brief_en: 'Bring intelligence into the physical world', description_zh: '融合大模型、视觉感知与运动控制的具身智能开发平台，提供仿真训练、算法部署、场景适配与应用开发工具，助力企业快速构建具身智能应用。', description_en: '', price: 280000, cover_image: '', category_id: 4, is_featured: false, is_active: true, sort_order: 7, created_at: '', updated_at: '' },
  { id: 8, name_zh: '智能机器人集成方案', name_en: 'Smart Robot Integration', brief_zh: '场景化机器人应用，提升作业效率', brief_en: 'Scenario-based robotics for efficiency', description_zh: '面向巡检、物流、服务、制造等场景的具身智能机器人集成方案，结合行业需求提供机器人选型、系统集成、算法优化与运维服务。', description_en: '', price: 36000, cover_image: '', category_id: 4, is_featured: false, is_active: true, sort_order: 8, created_at: '', updated_at: '' },
]

export const demoNewsCategories: NewsCategory[] = [
  { id: 1, name_zh: '企业新闻', name_en: 'Corporate News', description_zh: '', description_en: '', sort_order: 1, is_active: true },
  { id: 2, name_zh: '行业洞察', name_en: 'Industry Insights', description_zh: '', description_en: '', sort_order: 2, is_active: true },
  { id: 3, name_zh: '技术动态', name_en: 'Tech Updates', description_zh: '', description_en: '', sort_order: 3, is_active: true },
]

export const demoNews: News[] = [
  { id: 1, title_zh: '锦囊信息荣获"2026年度优秀数字化转型服务商"', title_en: '', summary_zh: '在第十届中国企业数字化发展论坛上，锦囊信息凭借领先的技术实力与卓越的客户口碑，荣获"2026年度优秀数字化转型服务商"称号。', summary_en: '', content_zh: '<p>在第十届中国企业数字化发展论坛上，锦囊信息凭借领先的技术实力与卓越的客户口碑，荣获"2026年度优秀数字化转型服务商"称号。这是继2024年获得"最具创新力信息咨询品牌"之后，公司获得的又一重要荣誉。</p><p>评委会表示，锦囊信息在技术创新、项目交付、客户满意度等方面均表现突出，是数字化转型服务领域的优秀代表。</p>', content_en: '', cover_image: '', category_id: 1, slug: 'best-digital-service-2026', is_published: true, published_at: '2026-08-15', created_at: '', updated_at: '', category_name_zh: '企业新闻' },
  { id: 2, title_zh: '成都研发中心正式启用，强化西南区域服务能力', title_en: '', summary_zh: '锦囊信息成都研发中心在成都高新区正式揭牌启用，将重点投入物联网与人工智能技术研发，并为西南地区客户提供本地化服务。', summary_en: '', content_zh: '<p>锦囊信息成都研发中心在成都高新区正式揭牌启用。作为公司重要的区域研发布局，成都中心将重点投入物联网、人工智能与光储充技术等前沿技术研发。</p><p>中心建成后，将大幅提升公司对西南地区客户的本地化响应速度与服务能力，形成上海、北京、成都三地协同的研发服务体系。</p>', content_en: '', cover_image: '', category_id: 3, slug: 'chengdu-rd-center', is_published: true, published_at: '2026-08-10', created_at: '', updated_at: '', category_name_zh: '技术动态' },
  { id: 3, title_zh: '2026年中国企业数字化转型趋势洞察', title_en: '', summary_zh: '最新研究报告显示，2026年中国企业数字化投入持续增长，物联网、人工智能与数据要素成为转型的核心驱动力。', summary_en: '', content_zh: '<p>据行业研究机构发布的最新报告显示，2026年中国企业数字化转型投入持续增长，物联网、人工智能与数据要素成为转型的核心驱动力。</p><p>报告指出，企业正从单一系统建设转向全链路数字化重构，对一体化解决方案、数据治理与安全合规的需求显著提升。具备行业理解与交付能力的信息咨询服务商将获得更多市场机会。</p>', content_en: '', cover_image: '', category_id: 2, slug: 'digital-trend-2026', is_published: true, published_at: '2026-08-05', created_at: '', updated_at: '', category_name_zh: '行业洞察' },
  { id: 4, title_zh: '锦囊信息与华东理工大学达成产学研战略合作', title_en: '', summary_zh: '双方将在人工智能、具身智能技术人才培养与科研成果转化等领域展开深度合作，共建产学研创新平台。', summary_en: '', content_zh: '<p>锦囊信息与华东理工大学近日签署产学研战略合作协议。双方将在人工智能、具身智能、物联网技术人才培养、关键技术研发与科研成果转化等领域展开深度合作。</p><p>通过共建联合实验室与实习实践基地，双方将推动前沿技术研究成果向产业应用转化，同时为公司持续输送高素质技术人才，实现校企合作共赢。</p>', content_en: '', cover_image: '', category_id: 1, slug: 'university-partnership', is_published: true, published_at: '2026-07-28', created_at: '', updated_at: '', category_name_zh: '企业新闻' },
  { id: 5, title_zh: '新一代智能化产品家族隆重发布', title_en: '', summary_zh: '锦囊信息2026新品发布会在上海举行，推出涵盖具身智能开发、光储充管理与企业级物联网的多款新产品。', summary_en: '', content_zh: '<p>锦囊信息2026新品发布会在上海隆重举行。本次发布会推出了涵盖具身智能开发平台、智慧能源管理与企业级物联网的多款新产品与平台升级。</p><p>其中，基于大模型的具身智能开发平台与光储充一体化解决方案成为发布会的亮点，展示了公司在智能技术与绿色能源融合方面的最新成果，获得与会客户与合作伙伴的高度关注。</p>', content_en: '', cover_image: '', category_id: 1, slug: 'new-products-2026', is_published: true, published_at: '2026-07-20', created_at: '', updated_at: '', category_name_zh: '企业新闻' },
]

export const demoStores: Store[] = [
  { id: 1, name: '宁波总部', address: '浙江省宁波市江北区长兴路689弄21号10幢112室', phone: '15858438256', latitude: 29.9458, longitude: 121.4740, business_hours: '09:00-18:00', province: '浙江', city: '宁波', district: '江北区', cover_image: '', is_active: true },
  { id: 2, name: '北京分公司', address: '北京市海淀区中关村软件园二期9号楼', phone: '010-5888-6666', latitude: 39.9087, longitude: 116.4601, business_hours: '09:00-18:00', province: '北京', city: '北京', district: '海淀区', cover_image: '', is_active: false },
  { id: 3, name: '成都研发中心', address: '成都市高新区天府软件园C区12栋', phone: '028-8888-6666', latitude: 30.6546, longitude: 104.0836, business_hours: '09:00-18:00', province: '四川', city: '成都', district: '高新区', cover_image: '', is_active: false },
  { id: 4, name: '杭州分公司', address: '杭州市余杭区未来科技城海创园5号楼', phone: '0571-8888-6666', latitude: 30.2421, longitude: 120.1595, business_hours: '09:00-18:00', province: '浙江', city: '杭州', district: '余杭区', cover_image: '', is_active: false },
  { id: 5, name: '广州分公司', address: '广州市天河区珠江新城华夏路10号', phone: '020-8888-6666', latitude: 23.1369, longitude: 113.3291, business_hours: '09:00-18:00', province: '广东', city: '广州', district: '天河区', cover_image: '', is_active: false },
  { id: 6, name: '深圳研发中心', address: '深圳市南山区科技园南区科苑南路15号', phone: '0755-8888-6666', latitude: 22.5472, longitude: 114.0889, business_hours: '09:00-18:00', province: '广东', city: '深圳', district: '南山区', cover_image: '', is_active: false },
]

export const demoCases: CaseItem[] = [
  { id: 1, title_zh: '某大型制造企业数字化转型项目', title_en: 'Digital Transformation for Manufacturing', description_zh: '为客户构建覆盖生产、供应链与质量管理的数字化平台，实现业务流程全面打通，生产效率提升35%，交付周期缩短40%。', description_en: '', cover_image: '', slug: 'manufacturing-digital', sort_order: 1, is_active: true, created_at: '2026-06-01', updated_at: '' },
  { id: 2, title_zh: '某汽车制造企业光储充一体化项目', title_en: 'Solar-Storage-Charging for Automotive', description_zh: '为客户园区建设光伏发电、储能与智能充电一体化系统，年发电量超500万度，综合用能成本降低40%，助力企业实现绿色低碳转型。', description_en: '', cover_image: '', slug: 'solar-storage-charging', sort_order: 2, is_active: true, created_at: '2026-05-15', updated_at: '' },
  { id: 3, title_zh: '某连锁零售企业物联网平台建设', title_en: 'IoT Platform for Retail Chain', description_zh: '为全国门店部署物联网感知设备与数据采集平台，实现设备远程监控、能耗管理与智能运维，门店运营效率提升30%。', description_en: '', cover_image: '', slug: 'retail-iot', sort_order: 3, is_active: true, created_at: '2026-05-01', updated_at: '' },
  { id: 4, title_zh: '某政府机构智慧政务平台', title_en: 'Smart Government Platform', description_zh: '打造一体化政务服务与协同办公平台，实现业务流程电子化与数据共享，群众办事材料精简60%，审批效率显著提升。', description_en: '', cover_image: '', slug: 'smart-government', sort_order: 4, is_active: true, created_at: '2026-04-15', updated_at: '' },
  { id: 5, title_zh: '某物流企业具身智能巡检方案', title_en: 'Embodied Intelligence for Logistics', description_zh: '在物流园区部署具身智能巡检机器人，实现自动化巡检、异常识别与智能预警，人工巡检成本降低50%，安全检查覆盖率提升至100%。', description_en: '', cover_image: '', slug: 'embodied-inspection', sort_order: 5, is_active: true, created_at: '2026-04-01', updated_at: '' },
  { id: 6, title_zh: '某教育集团智慧校园建设', title_en: 'Smart Campus for Education Group', description_zh: '构建覆盖教学、管理与服务的智慧校园生态，融合物联网感知、光储充技术与绿色能源应用，助力教育数字化升级。', description_en: '', cover_image: '', slug: 'smart-campus', sort_order: 6, is_active: true, created_at: '2026-03-15', updated_at: '' },
]

export const demoRecruitments: Recruitment[] = [
  { id: 1, title_zh: '物联网解决方案架构师', title_en: '', channel: 'social', job_type: 'full_time', department: '技术部', location: '宁波', education: '本科及以上', experience_years: 5, salary_min: 25000, salary_max: 40000, responsibilities_zh: '1. 负责企业级物联网解决方案的架构设计\n2. 主导设备接入、数据采集与边缘计算方案落地\n3. 参与技术评审与方案优化', responsibilities_en: '', requirements_zh: '1. 5年以上物联网相关经验，熟悉主流物联网协议\n2. 熟悉边缘计算、云平台与数据架构设计\n3. 有工业物联网或智慧园区项目经验者优先', requirements_en: '', benefits_zh: '五险一金、补充医疗保险、年度体检、技术培训、弹性工作', benefits_en: '', is_active: true },
  { id: 2, title_zh: '项目经理', title_en: '', channel: 'social', job_type: 'full_time', department: '交付部', location: '宁波', education: '本科及以上', experience_years: 3, salary_min: 15000, salary_max: 25000, responsibilities_zh: '1. 负责信息化项目的全生命周期管理\n2. 制定项目计划，把控进度、成本与质量\n3. 协调客户与内部团队，保障项目顺利交付', responsibilities_en: '', requirements_zh: '1. 3年以上IT项目管理经验\n2. 熟悉软件工程流程与项目管理方法\n3. 具备良好的沟通协调与风险把控能力', requirements_en: '', benefits_zh: '五险一金、绩效奖金、项目奖金、带薪年假、晋升通道', benefits_en: '', is_active: true },
  { id: 3, title_zh: '数字化转型咨询顾问', title_en: '', channel: 'social', job_type: 'full_time', department: '咨询部', location: '宁波', education: '本科及以上', experience_years: 5, salary_min: 25000, salary_max: 45000, responsibilities_zh: '1. 为企业提供数字化转型诊断与咨询服务\n2. 设计转型蓝图、路线图与实施方案\n3. 参与客户沟通与方案汇报', responsibilities_en: '', requirements_zh: '1. 5年以上咨询或企业信息化经验\n2. 熟悉企业数字化方法论与行业最佳实践\n3. 具备优秀的分析与方案撰写能力', requirements_en: '', benefits_zh: '五险一金、绩效奖金、专业培训、带薪年假、晋升通道', benefits_en: '', is_active: true },
  { id: 4, title_zh: '前端开发工程师', title_en: '', channel: 'social', job_type: 'full_time', department: '技术部', location: '宁波', education: '本科及以上', experience_years: 3, salary_min: 18000, salary_max: 30000, responsibilities_zh: '1. 负责公司产品与项目的前端开发\n2. 优化用户体验与页面性能\n3. 参与前端技术架构设计与组件库建设', responsibilities_en: '', requirements_zh: '1. 精通React/Vue/TypeScript\n2. 熟悉前端工程化与性能优化\n3. 具备良好的代码规范与团队协作意识', requirements_en: '', benefits_zh: '五险一金、弹性工作、技术分享、带薪年假', benefits_en: '', is_active: true },
  { id: 5, title_zh: '管理培训生', title_en: '', channel: 'campus', job_type: 'full_time', department: '综合管理', location: '宁波', education: '本科及以上', experience_years: 0, salary_min: 8000, salary_max: 12000, responsibilities_zh: '1. 在咨询、研发、交付等核心部门轮岗学习\n2. 参与实际项目，积累业务与技术经验\n3. 完成系统的培养计划与阶段考核', responsibilities_en: '', requirements_zh: '1. 2027届应届毕业生，计算机或相关专业优先\n2. 对信息咨询行业有浓厚兴趣\n3. 具备优秀的学习能力与沟通表达能力', requirements_en: '', benefits_zh: '五险一金、系统培训、导师带教、快速晋升通道', benefits_en: '', is_active: true },
  { id: 6, title_zh: '具身智能算法工程师', title_en: '', channel: 'campus', job_type: 'full_time', department: '研发部', location: '宁波', education: '硕士及以上', experience_years: 0, salary_min: 15000, salary_max: 25000, responsibilities_zh: '1. 参与具身智能算法的研发与优化\n2. 负责机器人感知、规划与控制算法实现\n3. 参与算法训练、仿真测试与场景适配', responsibilities_en: '', requirements_zh: '1. 计算机、人工智能、自动化等相关专业，应届硕士毕业生\n2. 熟悉深度学习、强化学习与机器人学基础\n3. 具备良好的编程能力与动手能力', requirements_en: '', benefits_zh: '五险一金、专业培训、导师带教、带薪年假', benefits_en: '', is_active: true },
]

export const demoMilestones: Milestone[] = [
  { id: 1, year: '2021', title_zh: '公司创立', title_en: 'Company Founded', description_zh: '锦囊信息在宁波成立，聚焦企业数字化转型咨询，开启信息咨询与咨询服务之路。', description_en: '', sort_order: 1 },
  { id: 2, year: '2022', title_zh: '业务起步', title_en: 'Business Launch', description_zh: '组建核心咨询与技术团队，服务首批客户，建立数字化转型咨询与项目实施能力。', description_en: '', sort_order: 2 },
  { id: 3, year: '2023', title_zh: '业务拓展', title_en: 'Business Expansion', description_zh: '拓展企业级物联网业务，服务客户突破100家，形成华东区业务布局与市场口碑。', description_en: '', sort_order: 3 },
  { id: 4, year: '2024', title_zh: '技术升级', title_en: 'Technology Upgrade', description_zh: '布局光储充技术与具身智能领域，推出自主解决方案，完成从咨询向综合解决方案的升级。', description_en: '', sort_order: 4 },
  { id: 5, year: '2026', title_zh: '新的里程碑', title_en: 'New Milestone', description_zh: '形成数字化转型、企业级物联网、光储充技术、具身智能四大核心业务体系，持续助力企业智能化升级。', description_en: '', sort_order: 5 },
]

// ============================================================
// 网站基本信息配置
// 公司名称、简介、联系方式等在这里修改，全站自动更新
// ============================================================

// 自动查找总部网点：优先名称含"总部"的启用网点，否则取第一个启用网点
const headquarters =
  demoStores.find(store => store.name.includes('总部') && store.is_active) ||
  demoStores.find(store => store.is_active)

export const siteConfig = {
  // 公司名称
  name: '宁波锦囊信息咨询有限公司',
  nameEn: 'Kingknow Tech',

  // 品牌口号
  slogan: '技术驱动，智慧未来',
  sloganEn: 'Tech-Driven, Smart Future',

  // 网站描述（用于页面简介和 SEO）
  description: '锦囊信息（Kingknow Tech），专业信息咨询公司，提供数字化转型、企业级物联网、光储充技术与具身智能解决方案。',

  // 公司简介（关于我们页面的品牌故事）
  intro: [
    '宁波锦囊信息咨询有限公司（Kingknow Tech）创立于2021年，是一家专业的信息咨询公司，致力于为企业提供专业的数字化转型、企业级物联网、光储充技术与具身智能解决方案。',
    '锦囊信息始终坚持"专业咨询、技术赋能"的理念。我们汇聚物联网、人工智能与绿色能源领域的前沿技术，构建核心能力；我们坚持高标准交付体系，由资深顾问与工程师团队精准把控每一个环节。',
    '五年来，锦囊信息不仅是一家咨询服务商，更是企业数字化转型的同行者。我们相信，一项好技术，能够驱动增长，连接未来。',
  ],

  // 首页简介（首页"关于锦囊信息"板块）
  homeIntro: [
    '锦囊信息（Kingknow Tech）创立于2021年，是一家专业的信息咨询公司。我们致力于提供数字化转型、企业级物联网、光储充技术与具身智能解决方案。',
    '锦囊信息始终不忘初心，致力于为每一家企业提供专业可靠的智能化服务。',
  ],

  // 联系方式
  // 地址自动取自总部网点（在 demoStores 中修改），其余单独设置
  contact: {
    address: headquarters?.address || '请设置总部网点地址',
    phone: '15858438256',
    email: 'admin@jinnang.tech',
    workTime: '周一至周五 09:00-18:00',
    wechat: '',
    weibo: '',
    douyin: '',
  },

  // 备案信息
  beian: {
    // 公安备案
    police: '浙公网安备33020502001433号',
    policeUrl: 'https://beian.mps.gov.cn/#/query/webSearch?code=33020502001433',
    // ICP 备案
    icp: '浙ICP备2026013099号',
    icpUrl: 'https://beian.miit.gov.cn/#/Integrated/index',
  },
}
