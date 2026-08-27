import type { Product, ProductCategory, News, NewsCategory, Store, CaseItem, Recruitment, Banner, Milestone } from './types'

export const demoBanners: Banner[] = [
  {
    id: 1,
    title_zh: '百年传承，匠心烘焙',
    title_en: 'Century Heritage, Artisan Roasting',
    subtitle_zh: '醇香咖啡，为您带来每一刻的美好时光',
    subtitle_en: 'Chunxiang Coffee, bringing you wonderful moments',
    image_url: '',
    link_url: '/products',
    link_text_zh: '探索产品',
    link_text_en: 'Explore Products',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 2,
    title_zh: '源自1905年的咖啡传奇',
    title_en: 'Coffee Legend Since 1905',
    subtitle_zh: '了解我们的品牌故事',
    subtitle_en: 'Discover our brand story',
    image_url: '',
    link_url: '/about',
    link_text_zh: '了解品牌',
    link_text_en: 'Learn More',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 3,
    title_zh: '携手共创咖啡事业',
    title_en: 'Join Our Coffee Business',
    subtitle_zh: '200+门店，50+城市，期待您的加入',
    subtitle_en: '200+ stores, 50+ cities, welcome to join',
    image_url: '',
    link_url: '/franchise',
    link_text_zh: '了解加盟',
    link_text_en: 'Learn Franchise',
    sort_order: 3,
    is_active: true,
  },
]

export const demoCategories: ProductCategory[] = [
  { id: 1, name_zh: '经典咖啡', name_en: 'Classic Coffee', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 1, is_active: true },
  { id: 2, name_zh: '特调饮品', name_en: 'Special Drinks', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 2, is_active: true },
  { id: 3, name_zh: '非咖啡饮品', name_en: 'Non-Coffee', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 3, is_active: true },
  { id: 4, name_zh: '甜点', name_en: 'Desserts', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 4, is_active: true },
  { id: 5, name_zh: '轻食', name_en: 'Light Meals', description_zh: '', description_en: '', cover_image: '', parent_id: null, sort_order: 5, is_active: true },
]

export const demoProducts: Product[] = [
  { id: 1, name_zh: '经典拿铁', name_en: 'Classic Latte', brief_zh: '意式浓缩与丝滑牛奶的完美融合', brief_en: 'Perfect blend of espresso and silky milk', description_zh: '精选阿拉比卡咖啡豆，深度烘焙后萃取浓郁意式浓缩，搭配新鲜蒸热的牛奶，呈现出丝滑顺口的经典风味。', description_en: '', price: 32, cover_image: '', category_id: 1, is_featured: true, is_active: true, sort_order: 1, created_at: '', updated_at: '' },
  { id: 2, name_zh: '醇香摩卡', name_en: 'Mocha', brief_zh: '巧克力与咖啡的浪漫邂逅', brief_en: 'Romantic encounter of chocolate and coffee', description_zh: '浓郁意式浓缩与比利时巧克力酱完美融合， topped with绵密奶泡，每一口都是味蕾的享受。', description_en: '', price: 36, cover_image: '', category_id: 1, is_featured: true, is_active: true, sort_order: 2, created_at: '', updated_at: '' },
  { id: 3, name_zh: '手冲单品', name_en: 'Pour Over', brief_zh: '单一产区，手工冲泡，纯粹风味', brief_en: 'Single origin, hand brewed, pure flavor', description_zh: '甄选埃塞俄比亚耶加雪菲产区精品豆，中浅烘焙保留花果香气，由资深咖啡师手工冲泡，呈现咖啡最本真的风味。', description_en: '', price: 42, cover_image: '', category_id: 1, is_featured: true, is_active: true, sort_order: 3, created_at: '', updated_at: '' },
  { id: 4, name_zh: '冰萃冷泡', name_en: 'Cold Brew', brief_zh: '12小时低温萃取，清爽顺滑', brief_en: '12-hour cold extraction, refreshing and smooth', description_zh: '精选哥伦比亚咖啡豆粗研磨，经12小时低温慢速萃取，口感清爽顺滑，带有淡淡的巧克力和坚果风味。', description_en: '', price: 28, cover_image: '', category_id: 2, is_featured: true, is_active: true, sort_order: 4, created_at: '', updated_at: '' },
  { id: 5, name_zh: '焦糖玛奇朵', name_en: 'Caramel Macchiato', brief_zh: '香甜焦糖与浓郁咖啡的层次之美', brief_en: 'Layered beauty of sweet caramel and rich coffee', description_zh: '香草风味牛奶为基底，注入浓缩咖啡，顶部淋上手工熬制的焦糖酱，层次分明，口感丰富。', description_en: '', price: 35, cover_image: '', category_id: 2, is_featured: false, is_active: true, sort_order: 5, created_at: '', updated_at: '' },
  { id: 6, name_zh: '抹茶拿铁', name_en: 'Matcha Latte', brief_zh: '日式宇治抹茶与鲜牛奶的清新组合', brief_en: 'Japanese Uji matcha with fresh milk', description_zh: '选用日本宇治高品质抹茶粉，与新鲜牛奶调和，既有抹茶的清新回甘，又有牛奶的丝滑醇厚。', description_en: '', price: 30, cover_image: '', category_id: 3, is_featured: false, is_active: true, sort_order: 6, created_at: '', updated_at: '' },
  { id: 7, name_zh: '提拉米苏', name_en: 'Tiramisu', brief_zh: '经典意式甜点，浓郁咖啡风味', brief_en: 'Classic Italian dessert with rich coffee flavor', description_zh: '手工制作经典意式提拉米苏，选用马斯卡彭芝士与浓缩咖啡浸泡的手指饼干，撒上可可粉，口感细腻绵密。', description_en: '', price: 38, cover_image: '', category_id: 4, is_featured: false, is_active: true, sort_order: 7, created_at: '', updated_at: '' },
  { id: 8, name_zh: '牛油果三明治', name_en: 'Avocado Sandwich', brief_zh: '新鲜牛油果配全麦面包，健康轻食', brief_en: 'Fresh avocado on whole wheat bread, healthy light meal', description_zh: '新鲜牛油果泥搭配全麦吐司，配以水波蛋、樱桃番茄和混合生菜，营养均衡，清爽可口。', description_en: '', price: 35, cover_image: '', category_id: 5, is_featured: false, is_active: true, sort_order: 8, created_at: '', updated_at: '' },
]

export const demoNewsCategories: NewsCategory[] = [
  { id: 1, name_zh: '企业新闻', name_en: 'Corporate News', description_zh: '', description_en: '', sort_order: 1, is_active: true },
  { id: 2, name_zh: '行业资讯', name_en: 'Industry News', description_zh: '', description_en: '', sort_order: 2, is_active: true },
  { id: 3, name_zh: '门店动态', name_en: 'Store News', description_zh: '', description_en: '', sort_order: 3, is_active: true },
]

export const demoNews: News[] = [
  { id: 1, title_zh: '醇香咖啡荣获"2026年度最佳咖啡连锁品牌"', title_en: '', summary_zh: '在第十二届中国餐饮行业颁奖典礼上，醇香咖啡凭借卓越的产品品质和品牌影响力，荣获"2026年度最佳咖啡连锁品牌"殊荣。', summary_en: '', content_zh: '<p>在第十二届中国餐饮行业颁奖典礼上，醇香咖啡凭借卓越的产品品质和品牌影响力，荣获"2026年度最佳咖啡连锁品牌"殊荣。这是继2024年获得"最具投资价值咖啡品牌"之后，醇香咖啡获得的又一重要荣誉。</p><p>评委会表示，醇香咖啡在品牌传承、产品创新、门店扩张和消费者口碑等方面均表现出色，是当之无愧的行业标杆。</p>', content_en: '', cover_image: '', category_id: 1, slug: 'best-coffee-brand-2026', is_published: true, published_at: '2026-08-15', created_at: '', updated_at: '', category_name_zh: '企业新闻' },
  { id: 2, title_zh: '第200家门店落户成都太古里', title_en: '', summary_zh: '醇香咖啡全国第200家门店在成都太古里正式开业，标志着品牌在全国布局中迈出了重要一步。', summary_en: '', content_zh: '<p>醇香咖啡全国第200家门店在成都太古里正式开业。成都作为中国西南地区的消费中心城市，是醇香咖啡全国布局的重要战略节点。</p><p>太古里店以"城市花园"为设计主题，融合了成都本地的茶文化元素与醇香咖啡的百年烘焙传统，打造出独特的消费体验空间。</p>', content_en: '', cover_image: '', category_id: 3, slug: 'store-200-chengdu', is_published: true, published_at: '2026-08-10', created_at: '', updated_at: '', category_name_zh: '门店动态' },
  { id: 3, title_zh: '2026年中国咖啡市场趋势报告', title_en: '', summary_zh: '据最新行业报告显示，2026年中国咖啡市场规模突破5000亿元，连锁咖啡品牌市场集中度持续提升。', summary_en: '', content_zh: '<p>据中国咖啡行业协会发布的最新报告显示，2026年中国咖啡市场规模已突破5000亿元大关，年增长率达到18%。</p><p>报告指出，消费者对咖啡品质的要求日益提高，精品咖啡和特色饮品成为市场增长的主要驱动力。连锁品牌凭借标准化的品质管控和强大的供应链优势，市场集中度持续提升。</p>', content_en: '', cover_image: '', category_id: 2, slug: 'market-trend-2026', is_published: true, published_at: '2026-08-05', created_at: '', updated_at: '', category_name_zh: '行业资讯' },
  { id: 4, title_zh: '醇香咖啡与云南咖啡产区达成战略合作', title_en: '', summary_zh: '醇香咖啡与云南省普洱市、保山市等核心咖啡产区签署战略合作协议，从源头把控咖啡豆品质。', summary_en: '', content_zh: '<p>醇香咖啡近日与云南省普洱市、保山市等核心咖啡产区签署了长期战略合作协议。此次合作将覆盖超过5000亩的优质咖啡种植基地。</p><p>通过深度合作，醇香咖啡将从源头把控咖啡豆品质，同时帮助当地咖农提升种植技术和管理水平，实现互利共赢。</p>', content_en: '', cover_image: '', category_id: 1, slug: 'yunnan-cooperation', is_published: true, published_at: '2026-07-28', created_at: '', updated_at: '', category_name_zh: '企业新闻' },
  { id: 5, title_zh: '夏季新品发布会：冰爽系列惊艳亮相', title_en: '', summary_zh: '醇香咖啡2026夏季新品发布会在上海举行，推出6款冰爽系列新品，为消费者带来夏日清凉体验。', summary_en: '', content_zh: '<p>醇香咖啡2026夏季新品发布会在上海隆重举行。本次发布会推出了包括冰萃冷泡、水果气泡咖啡等在内的6款夏季新品。</p><p>其中，"热带风暴"系列以百香果、芒果等热带水果搭配冷萃咖啡，清新爽口，成为发布会上的最大亮点。</p>', content_en: '', cover_image: '', category_id: 1, slug: 'summer-new-products', is_published: true, published_at: '2026-07-20', created_at: '', updated_at: '', category_name_zh: '企业新闻' },
]

export const demoStores: Store[] = [
  { id: 1, name: '南京东路旗舰店', address: '上海市黄浦区南京东路100号', phone: '021-6321-8888', latitude: 31.2397, longitude: 121.4856, business_hours: '07:00-23:00', province: '上海', city: '上海', district: '黄浦区', cover_image: '', is_active: true },
  { id: 2, name: '国贸店', address: '北京市朝阳区建国门外大街1号国贸商城B1层', phone: '010-6505-8888', latitude: 39.9087, longitude: 116.4601, business_hours: '08:00-22:00', province: '北京', city: '北京', district: '朝阳区', cover_image: '', is_active: true },
  { id: 3, name: '太古里店', address: '成都市锦江区中纱帽街8号成都远洋太古里', phone: '028-8666-8888', latitude: 30.6546, longitude: 104.0836, business_hours: '08:00-23:00', province: '四川', city: '成都', district: '锦江区', cover_image: '', is_active: true },
  { id: 4, name: '西湖店', address: '杭州市上城区南山路147号', phone: '0571-8706-8888', latitude: 30.2421, longitude: 120.1595, business_hours: '07:30-22:30', province: '浙江', city: '杭州', district: '上城区', cover_image: '', is_active: true },
  { id: 5, name: '天河城店', address: '广州市天河区天河路208号天河城1层', phone: '020-8559-8888', latitude: 23.1369, longitude: 113.3291, business_hours: '08:00-22:00', province: '广东', city: '广州', district: '天河区', cover_image: '', is_active: true },
  { id: 6, name: '华强北店', address: '深圳市福田区华强北路1019号', phone: '0755-8376-8888', latitude: 22.5472, longitude: 114.0889, business_hours: '07:30-22:30', province: '广东', city: '深圳', district: '福田区', cover_image: '', is_active: true },
]

export const demoCases: CaseItem[] = [
  { id: 1, title_zh: '城市花园主题店', title_en: 'City Garden Theme Store', description_zh: '将自然融入都市空间，打造城市中的绿色咖啡绿洲，为顾客提供独特的沉浸式咖啡体验。', description_en: '', cover_image: '', slug: 'city-garden', sort_order: 1, is_active: true, created_at: '2026-06-01', updated_at: '' },
  { id: 2, title_zh: '企业定制下午茶服务', title_en: 'Corporate Afternoon Tea', description_zh: '为知名企业定制专属下午茶方案，将醇香咖啡的品质服务延伸到企业办公空间。', description_en: '', cover_image: '', slug: 'corporate-tea', sort_order: 2, is_active: true, created_at: '2026-05-15', updated_at: '' },
  { id: 3, title_zh: '咖啡文化公益课堂', title_en: 'Coffee Culture Workshop', description_zh: '面向社区开设免费咖啡文化课堂，传播咖啡知识，丰富社区文化生活。', description_en: '', cover_image: '', slug: 'coffee-workshop', sort_order: 3, is_active: true, created_at: '2026-05-01', updated_at: '' },
  { id: 4, title_zh: '产地溯源之旅', title_en: 'Origin Trace Journey', description_zh: '组织咖啡爱好者前往云南产区，亲身体验从种植到采摘的咖啡旅程。', description_en: '', cover_image: '', slug: 'origin-journey', sort_order: 4, is_active: true, created_at: '2026-04-15', updated_at: '' },
  { id: 5, title_zh: '跨界艺术联名', title_en: 'Art Crossover', description_zh: '携手知名艺术家推出联名系列，将咖啡文化与艺术美学完美融合。', description_en: '', cover_image: '', slug: 'art-crossover', sort_order: 5, is_active: true, created_at: '2026-04-01', updated_at: '' },
  { id: 6, title_zh: '绿色环保计划', title_en: 'Green Initiative', description_zh: '全面推行可降解包装和咖啡渣回收计划，践行可持续发展理念。', description_en: '', cover_image: '', slug: 'green-initiative', sort_order: 6, is_active: true, created_at: '2026-03-15', updated_at: '' },
]

export const demoRecruitments: Recruitment[] = [
  { id: 1, title_zh: '高级咖啡烘焙师', title_en: '', channel: 'social', job_type: 'full_time', department: '生产部', location: '上海', education: '大专及以上', experience_years: 5, salary_min: 15000, salary_max: 25000, responsibilities_zh: '1. 负责咖啡豆的烘焙生产\n2. 研发新的烘焙配方\n3. 把控产品品质', responsibilities_en: '', requirements_zh: '1. 5年以上咖啡烘焙经验\n2. 熟悉各产区咖啡豆特性\n3. 持有SCA烘焙认证优先', requirements_en: '', benefits_zh: '五险一金、年度体检、员工咖啡福利、专业培训', benefits_en: '', is_active: true },
  { id: 2, title_zh: '门店运营经理', title_en: '', channel: 'social', job_type: 'full_time', department: '运营部', location: '北京', education: '本科及以上', experience_years: 3, salary_min: 12000, salary_max: 20000, responsibilities_zh: '1. 负责门店日常运营管理\n2. 团队建设和人员培训\n3. 达成门店经营目标', responsibilities_en: '', requirements_zh: '1. 3年以上餐饮管理经验\n2. 优秀的团队领导能力\n3. 良好的服务意识', requirements_en: '', benefits_zh: '五险一金、绩效奖金、员工咖啡福利、晋升通道', benefits_en: '', is_active: true },
  { id: 3, title_zh: '品牌营销总监', title_en: '', channel: 'social', job_type: 'full_time', department: '市场部', location: '上海', education: '本科及以上', experience_years: 8, salary_min: 25000, salary_max: 40000, responsibilities_zh: '1. 制定品牌营销策略\n2. 管理营销团队和预算\n3. 策划品牌活动', responsibilities_en: '', requirements_zh: '1. 8年以上品牌营销经验\n2. 丰富的媒体资源\n3. 出色的创意和执行力', requirements_en: '', benefits_zh: '五险一金、股票期权、年度旅游、高端培训', benefits_en: '', is_active: true },
  { id: 4, title_zh: '前端开发工程师', title_en: '', channel: 'social', job_type: 'full_time', department: '技术部', location: '上海', education: '本科及以上', experience_years: 3, salary_min: 18000, salary_max: 30000, responsibilities_zh: '1. 负责公司官网和管理后台的前端开发\n2. 优化用户体验和页面性能\n3. 参与技术方案设计', responsibilities_en: '', requirements_zh: '1. 精通React/TypeScript\n2. 熟悉前端工程化\n3. 良好的审美能力', requirements_en: '', benefits_zh: '五险一金、弹性工作、技术分享、员工咖啡福利', benefits_en: '', is_active: true },
  { id: 5, title_zh: '管理培训生', title_en: '', channel: 'campus', job_type: 'full_time', department: '综合管理', location: '全国', education: '本科及以上', experience_years: 0, salary_min: 8000, salary_max: 12000, responsibilities_zh: '1. 轮岗学习各业务模块\n2. 参与门店运营管理\n3. 完成培训考核计划', responsibilities_en: '', requirements_zh: '1. 2027届应届毕业生\n2. 热爱咖啡行业\n3. 优秀的学习能力和沟通能力', requirements_en: '', benefits_zh: '五险一金、系统培训、快速晋升通道、员工咖啡福利', benefits_en: '', is_active: true },
  { id: 6, title_zh: '咖啡研发助理', title_en: '', channel: 'campus', job_type: 'full_time', department: '研发部', location: '上海', education: '本科及以上', experience_years: 0, salary_min: 7000, salary_max: 10000, responsibilities_zh: '1. 协助新品研发和测试\n2. 参与感官评测\n3. 整理研发数据', responsibilities_en: '', requirements_zh: '1. 食品科学相关专业\n2. 对咖啡有浓厚兴趣\n3. 细致认真的工作态度', requirements_en: '', benefits_zh: '五险一金、专业培训、员工咖啡福利', benefits_en: '', is_active: true },
]

export const demoMilestones: Milestone[] = [
  { id: 1, year: '2005', title_zh: '品牌创立', title_en: 'Brand Founded', description_zh: '醇香咖啡在上海南京路开设第一家门店，开启百年品牌的新篇章。', description_en: '', sort_order: 1 },
  { id: 2, year: '2010', title_zh: '区域扩张', title_en: 'Regional Expansion', description_zh: '门店数量突破20家，覆盖长三角核心城市，建立区域品牌影响力。', description_en: '', sort_order: 2 },
  { id: 3, year: '2015', title_zh: '品牌升级', title_en: 'Brand Upgrade', description_zh: '启动加盟体系，门店数量达到80家，完成品牌形象全面升级。', description_en: '', sort_order: 3 },
  { id: 4, year: '2020', title_zh: '全国布局', title_en: 'National Layout', description_zh: '门店突破150家，覆盖全国30+城市，成为国内知名咖啡连锁品牌。', description_en: '', sort_order: 4 },
  { id: 5, year: '2026', title_zh: '新的里程碑', title_en: 'New Milestone', description_zh: '全国门店超过200家，覆盖50+城市，持续引领中国咖啡行业发展。', description_en: '', sort_order: 5 },
]
