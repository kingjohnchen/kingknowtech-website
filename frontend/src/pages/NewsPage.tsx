import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { demoNews, demoNewsCategories } from '../services/demoData'
import './NewsPage.css'

const PAGE_SIZE = 6

export function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

  const filteredNews = activeCategory
    ? demoNews.filter(n => n.category_id === activeCategory)
    : demoNews

  const paginatedNews = filteredNews.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const handleCategoryChange = (categoryId: number | null) => {
    setActiveCategory(categoryId)
    setCurrentPage(1)
  }

  return (
    <>
      <Helmet>
        <title>新闻资讯 - 醇香咖啡</title>
        <meta name="description" content="醇香咖啡新闻资讯，了解最新动态。" />
      </Helmet>

      <div className="news-page">
        <PageHeader
          title="新闻资讯"
          subtitle="了解醇香咖啡的最新动态与发展历程"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '新闻资讯' },
          ]}
        />

        <div className="container">
          <div className="news-filter">
            <button
              className={`filter-btn ${activeCategory === null ? 'active' : ''}`}
              onClick={() => handleCategoryChange(null)}
            >
              全部
            </button>
            {demoNewsCategories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.name_zh}
              </button>
            ))}
          </div>

          <div className="news-list">
            {paginatedNews.map(news => (
              <Link key={news.id} to={`/news/${news.id}`} className="news-list-item">
                <div className="news-list-image">
                  <div className="image-placeholder landscape">
                    <span>{news.category_name_zh}</span>
                  </div>
                </div>
                <div className="news-list-content">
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

          {filteredNews.length === 0 && (
            <div className="empty-state">
              <p>暂无新闻</p>
            </div>
          )}

          <Pagination
            current={currentPage}
            total={filteredNews.length}
            pageSize={PAGE_SIZE}
            onChange={setCurrentPage}
          />
        </div>
      </div>
    </>
  )
}
