import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { demoMilestones } from '../services/demoData'
import './AboutPage.css'

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>关于我们 - 醇香咖啡</title>
        <meta name="description" content="了解醇香咖啡的品牌故事和发展历程。" />
      </Helmet>

      <div className="about-page">
        <PageHeader
          title="关于醇香"
          subtitle="传承经典，品味生活"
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
                <p>
                  2005年，醇香咖啡在上海南京路开设了第一家门店。创始人怀着对咖啡的热爱和对品质的执着，
                  将百年烘焙工艺与现代咖啡文化相融合，创造出了独具特色的醇香风味。
                </p>
                <p>
                  从第一家小店到如今遍布全国50+城市的200+家门店，醇香咖啡始终坚持"品质至上、匠心传承"的理念。
                  我们深入埃塞俄比亚、哥伦比亚等世界优质咖啡产区，精选每一颗咖啡豆；
                  我们传承百年烘焙工艺，由资深烘焙师精准把控每一道工序。
                </p>
                <p>
                  二十年来，醇香咖啡不仅是一个咖啡品牌，更是一种生活态度的传递。
                  我们相信，一杯好咖啡，能够温暖人心，连接彼此。
                </p>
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
                  <p>让每一个人都能享受到一杯好咖啡</p>
                </div>
                <div className="value-item">
                  <h3>愿景</h3>
                  <p>成为中国最受信赖的咖啡连锁品牌</p>
                </div>
                <div className="value-item">
                  <h3>核心价值</h3>
                  <div className="core-values">
                    <span className="value-tag">品质至上</span>
                    <span className="value-tag">匠心传承</span>
                    <span className="value-tag">创新进取</span>
                    <span className="value-tag">温暖共享</span>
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
                <div className="feature-icon">&#x1F30D;</div>
                <h3>全球甄选</h3>
                <p>深入埃塞俄比亚、哥伦比亚等世界优质产区，精选每一颗咖啡豆</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">&#x1F525;</div>
                <h3>传统烘焙</h3>
                <p>资深烘焙师传承百年工艺，精准把控每一度温度与时间</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">&#x2615;</div>
                <h3>匠心制作</h3>
                <p>专业咖啡师精心制作，每一杯都是对品质的承诺</p>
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
                    <p>上海市黄浦区南京东路100号醇香大厦18层</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F4DE;</div>
                  <div>
                    <h4>联系电话</h4>
                    <p>400-888-6666</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F4E7;</div>
                  <div>
                    <h4>电子邮箱</h4>
                    <p>info@chunxiangcoffee.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">&#x1F552;</div>
                  <div>
                    <h4>工作时间</h4>
                    <p>周一至周五 09:00-18:00</p>
                  </div>
                </div>
                <div className="social-media">
                  <h4>社交媒体</h4>
                  <p>微信公众号：醇香咖啡Official</p>
                  <p>微博：@醇香咖啡</p>
                  <p>抖音：醇香咖啡</p>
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
