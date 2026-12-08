import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { demoMilestones, siteConfig } from '../services/demoData'
import './AboutPage.css'

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>关于我们 - {siteConfig.name}</title>
        <meta name="description" content={`了解${siteConfig.name}的发展历程与技术理念。`} />
      </Helmet>

      <div className="about-page">
        <PageHeader
          title="关于锦囊"
          subtitle={siteConfig.slogan}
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
                {siteConfig.intro.map((paragraph, index) => (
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
              {demoMilestones.map((milestone, index) => (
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
                    <p>{siteConfig.contact.address}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F4DE;</div>
                  <div>
                    <h4>联系电话</h4>
                    <p>{siteConfig.contact.phone}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F4E7;</div>
                  <div>
                    <h4>电子邮箱</h4>
                    <p>{siteConfig.contact.email}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F552;</div>
                  <div>
                    <h4>工作时间</h4>
                    <p>{siteConfig.contact.workTime}</p>
                  </div>
                </div>
                <div className="social-media">
                  <h4>社交媒体</h4>
                  <p>微信公众号：{siteConfig.contact.wechat}</p>
                  <p>微博：{siteConfig.contact.weibo}</p>
                  <p>抖音：{siteConfig.contact.douyin}</p>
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
