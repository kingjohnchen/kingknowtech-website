import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { getSiteConfigs } from '../services/contentApi'
import './AboutPage.css'

const defaultMilestones = [
  { id: 1, year: '2019', title_zh: '公司成立', description_zh: '锦囊信息在上海正式成立，专注企业数字化转型服务' },
  { id: 2, year: '2020', title_zh: '首个标杆项目', description_zh: '成功交付首个大型企业数字化咨询项目' },
  { id: 3, year: '2021', title_zh: '产品线拓展', description_zh: '推出物联网与光储充一体化解决方案' },
  { id: 4, year: '2023', title_zh: '全国布局', description_zh: '服务网点覆盖全国主要城市，客户突破500家' },
  { id: 5, year: '2024', title_zh: '具身智能发布', description_zh: '融合大模型与机器人技术，发布具身智能产品' },
]

export function AboutPage() {
  const [siteConfig, setSiteConfig] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getSiteConfigs()
      .then(configs => {
        if (!mounted) return
        setSiteConfig(configs)
        setLoading(false)
      })
      .catch(err => {
        if (!mounted) return
        console.error('站点配置加载失败', err)
        setError('数据加载失败，请稍后重试')
        setLoading(false)
      })
    return () => { mounted = false }
  }, [])

  const siteName = siteConfig['site_name'] || '锦囊信息'
  const siteSlogan = siteConfig['site_slogan'] || ''
  const introRaw = siteConfig['about_intro'] || ''
  const intro = introRaw ? introRaw.split('\n').filter(Boolean) : []
  const contactAddress = siteConfig['contact_address'] || ''
  const contactPhone = siteConfig['contact_phone'] || ''
  const contactEmail = siteConfig['contact_email'] || ''
  const contactWorkTime = siteConfig['contact_work_time'] || ''
  const contactWechat = siteConfig['contact_wechat'] || ''
  const contactWeibo = siteConfig['contact_weibo'] || ''
  const contactDouyin = siteConfig['contact_douyin'] || ''

  if (loading) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>加载中...</div>
  }
  if (error) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>{error}</div>
  }

  return (
    <>
      <Helmet>
        <title>关于我们 - {siteName}</title>
        <meta name="description" content={`了解${siteName}的发展历程与技术理念。`} />
      </Helmet>
      <div className="about-page">
        <PageHeader
          title="关于锦囊"
          subtitle={siteSlogan}
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '关于我们' },
          ]}
        />
        <section className="brand-story">
          <div className="container">
            <div className="brand-story-grid">
              <div className="brand-story-image">
                <div className="image-placeholder" style={{ aspectRatio: '4/3' }}>
                  <span>品牌宣传图</span>
                </div>
              </div>
              <div className="brand-story-content">
                <h2 className="section-heading">我们的故事</h2>
                {intro.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="timeline-section">
          <div className="container">
            <h2 className="section-title">发展历程</h2>
            <div className="timeline">
              <div className="timeline-line"></div>
              {defaultMilestones.map((milestone, index) => (
                <div
                  key={milestone.id}
                  className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                >
                  <div className="timeline-dot"></div>
                  <div className="timeline-card">
                    <span className="timeline-year">{milestone.year}</span>
                    <h3>{milestone.title_zh}</h3>
                    <p>{milestone.description_zh}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="brand-values-section">
          <div className="container">
            <div className="brand-values-grid">
              <div className="brand-values-image">
                <div className="image-placeholder" style={{ aspectRatio: '4/3' }}>
                  <span>品牌理念</span>
                </div>
              </div>
              <div className="brand-values-content">
                <h2 className="section-heading">品牌理念</h2>
                <div className="value-item">
                  <h3>使命</h3>
                  <p>让每一家企业都能享有专业的数字化与智能化解决方案</p>
                </div>
                <div className="value-item">
                  <h3>愿景</h3>
                  <p>成为中国最受信赖的信息咨询与智能技术解决方案伙伴</p>
                </div>
                <div className="value-item">
                  <h3>核心价值</h3>
                  <div className="core-values">
                    <span className="value-tag">品质至上</span>
                    <span className="value-tag">客户为先</span>
                    <span className="value-tag">创新进取</span>
                    <span className="value-tag">协作共赢</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="product-features-section">
          <div className="container">
            <h2 className="section-title">产品特色</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">&#x1F4CA;</div>
                <h3>数字化转型</h3>
                <p>资深顾问团队提供数字化诊断、蓝图规划与实施陪跑，助力企业平稳转型</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">&#x1F50C;</div>
                <h3>企业级物联网</h3>
                <p>提供设备接入、数据采集与边缘计算能力，构建全要素感知体系</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">&#x2600;</div>
                <h3>光储充技术</h3>
                <p>整合光伏发电、储能与智能充电，助力企业实现绿色低碳转型</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">&#x1F916;</div>
                <h3>具身智能</h3>
                <p>融合大模型与机器人技术，打造面向真实场景的具身智能解决方案</p>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-section">
          <div className="container">
            <h2 className="section-title">联系我们</h2>
            <div className="contact-grid">
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">&#x1F3E2;</div>
                  <div>
                    <h4>总部地址</h4>
                    <p>{contactAddress}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F4DE;</div>
                  <div>
                    <h4>联系电话</h4>
                    <p>{contactPhone}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F4E7;</div>
                  <div>
                    <h4>电子邮箱</h4>
                    <p>{contactEmail}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F552;</div>
                  <div>
                    <h4>工作时间</h4>
                    <p>{contactWorkTime}</p>
                  </div>
                </div>
                <div className="social-media">
                  <h4>社交媒体</h4>
                  <p>微信公众号：{contactWechat}</p>
                  <p>微博：{contactWeibo}</p>
                  <p>抖音：{contactDouyin}</p>
                </div>
              </div>
              <div className="contact-map">
                <div className="image-placeholder" style={{ aspectRatio: '4/3' }}>
                  <span>地图区域</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
