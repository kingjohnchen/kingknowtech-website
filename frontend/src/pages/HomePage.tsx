import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { demoBanners, demoProducts, demoNews } from '../services/demoData'
import './HomePage.css'

export function HomePage() {
  const [currentBanner, setCurrentBanner] = useState(0)
  const featuredProducts = demoProducts.filter(p => p.is_featured)
  const latestNews = demoNews.slice(0, 3)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % demoBanners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Helmet>
        <title>醇香咖啡 - 百年传承，匠心烘焙</title>
        <meta name="description" content="醇香咖啡，百年传承，匠心烘焙。提供高品质咖啡产品和加盟服务。" />
      </Helmet>

      <div className="home-page">
        <section className="hero-section">
          <div className="hero-slides">
            {demoBanners.map((banner, index) => (
              <div
                key={banner.id}
                className={`hero-slide ${index === currentBanner ? 'active' : ''}`}
              >
                <div className="hero-content">
                  <h1 className="hero-title">{banner.title_zh}</h1>
                  <p className="hero-subtitle">{banner.subtitle_zh}</p>
                  <div className="hero-buttons">
                    <Link to={banner.link_url} className="btn btn-primary">
                      {banner.link_text_zh}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-dots">
            {demoBanners.map((_, index) => (
              <button
                key={index}
                className={`hero-dot ${index === currentBanner ? 'active' : ''}`}
                onClick={() => setCurrentBanner(index)}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </section>

        <section className="brand-story-section">
          <div className="container">
            <div className="brand-story-grid">
              <div className="brand-story-image">
                <div className="image-placeholder">
                  <span>品牌宣传图</span>
                </div>
              </div>
              <div className="brand-story-content">
                <h2 className="section-title left">关于醇香咖啡</h2>
                <p>
                  醇香咖啡源自1905年，历经百年传承，始终坚持匠心烘焙的理念。
                  我们精选全球优质咖啡豆，严格把控每一道工序，只为给您带来每一刻的美好时光。
                </p>
                <p>
                  从上海南京路的第一家门店到如今遍布全国50+城市的200+家门店，
                  醇香咖啡始终不忘初心，致力于为每一位顾客呈现最纯正的咖啡风味。
                </p>
                <Link to="/about" className="link-arrow">
                  了解更多 <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="featured-products-section">
          <div className="container">
            <h2 className="section-title">招牌推荐</h2>
            <div className="products-grid">
              {featuredProducts.map(product => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="product-card"
                >
                  <div className="product-image">
                    <div className="image-placeholder square">
                      <span>{product.name_zh}</span>
                    </div>
                    {product.is_featured && <span className="product-badge">招牌</span>}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name_zh}</h3>
                    <p className="product-brief">{product.brief_zh}</p>
                    <p className="product-price">&yen;{product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="section-action">
              <Link to="/products" className="btn btn-outline">
                查看全部产品
              </Link>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">200+</span>
                <span className="stat-label">全国门店</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">覆盖城市</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">20</span>
                <span className="stat-label">年品牌历程</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1000万+</span>
                <span className="stat-label">忠实顾客</span>
              </div>
            </div>
            <div className="section-action">
              <Link to="/stores" className="btn btn-outline-light">
                查看全部门店
              </Link>
            </div>
          </div>
        </section>

        <section className="franchise-section">
          <div className="container">
            <h2 className="section-title">加盟醇香</h2>
            <div className="franchise-grid">
              <div className="franchise-card">
                <div className="franchise-icon">&#x1F3E2;</div>
                <h3>成熟模式</h3>
                <p>20年连锁运营经验，成熟的门店管理模式</p>
              </div>
              <div className="franchise-card">
                <div className="franchise-icon">&#x1F4AA;</div>
                <h3>全程扶持</h3>
                <p>从选址到运营，全方位加盟支持服务</p>
              </div>
              <div className="franchise-card">
                <div className="franchise-icon">&#x1F31F;</div>
                <h3>品牌赋能</h3>
                <p>200+门店品牌势能，共享品牌红利</p>
              </div>
            </div>
            <div className="section-action">
              <Link to="/franchise" className="btn btn-primary-dark">
                了解加盟详情
              </Link>
            </div>
          </div>
        </section>

        <section className="latest-news-section">
          <div className="container">
            <h2 className="section-title">最新动态</h2>
            <div className="news-grid">
              {latestNews.map(news => (
                <Link
                  key={news.id}
                  to={`/news/${news.id}`}
                  className="news-card"
                >
                  <div className="news-image">
                    <div className="image-placeholder landscape">
                      <span>{news.category_name_zh}</span>
                    </div>
                  </div>
                  <div className="news-info">
                    <div className="news-meta">
                      <span className="news-category">{news.category_name_zh}</span>
                      <span className="news-date">{news.published_at}</span>
                    </div>
                    <h3 className="news-title">{news.title_zh}</h3>
                    <p className="news-summary">{news.summary_zh}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="section-action">
              <Link to="/news" className="btn btn-outline">
                查看全部新闻
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
