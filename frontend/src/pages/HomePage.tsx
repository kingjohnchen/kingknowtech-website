import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { demoBanners, siteConfig } from '../services/demoData'
import { getNews, getProducts } from '../services/contentApi'
import type { News, Product } from '../services/types'
import './HomePage.css'

export function HomePage() {
  const [currentBanner, setCurrentBanner] = useState(0)
  const [products, setProducts] = useState<Product[]>([])
  const [news, setNews] = useState<News[]>([])

  useEffect(() => {
    let mounted = true
    Promise.all([
      getProducts({ is_active: true, is_featured: true }),
      getNews({ is_published: true }),
    ])
      .then(([productList, newsList]) => {
        if (!mounted) return
        setProducts(productList)
        setNews(newsList)
      })
      .catch(error => console.error('首页数据加载失败', error))
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % demoBanners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const featuredProducts = products.filter(p => p.is_featured)
  const latestNews = news.slice(0, 3)

  return (
    <>
      <Helmet>
        <title>{siteConfig.name} - {siteConfig.slogan}</title>
        <meta name="description" content={siteConfig.description} />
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
                <h2 className="section-title left">关于锦囊信息</h2>
                {siteConfig.homeIntro.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <Link to="/about" className="link-arrow">
                  了解更多 <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="featured-products-section">
          <div className="container">
            <h2 className="section-title">核心服务</h2>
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
                    {product.is_featured && <span className="product-badge">热门</span>}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name_zh}</h3>
                    <p className="product-brief">{product.brief_zh}</p>
                    <p className="product-price">&yen;{product.price} 起</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="section-action">
              <Link to="/products" className="btn btn-outline">
                查看全部服务
              </Link>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">服务客户</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">行业案例</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5</span>
                <span className="stat-label">年专业积累</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">客户满意度</span>
              </div>
            </div>
            <div className="section-action">
              <Link to="/stores" className="btn btn-outline-light">
                查看全部网点
              </Link>
            </div>
          </div>
        </section>

        <section className="franchise-section">
          <div className="container">
            <h2 className="section-title">合作共赢</h2>
            <div className="franchise-grid">
              <div className="franchise-card">
                <div className="franchise-icon">&#x1F3E2;</div>
                <h3>成熟模式</h3>
                <p>5年专业积累，成熟的项目交付体系</p>
              </div>
              <div className="franchise-card">
                <div className="franchise-icon">&#x1F4AA;</div>
                <h3>全程扶持</h3>
                <p>从规划到上线，全方位技术支持服务</p>
              </div>
              <div className="franchise-card">
                <div className="franchise-icon">&#x1F31F;</div>
                <h3>品牌赋能</h3>
                <p>1000+客户成功实践，共享数字化红利</p>
              </div>
            </div>
            <div className="section-action">
              <Link to="/franchise" className="btn btn-primary-dark">
                了解合作详情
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
                      <span>{news.category_name_zh || '新闻动态'}</span>
                    </div>
                  </div>
                  <div className="news-info">
                    <div className="news-meta">
                      <span className="news-category">{news.category_name_zh || '新闻动态'}</span>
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
