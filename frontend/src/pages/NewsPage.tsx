import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { getNews, getNewsCategories } from '../services/contentApi'
import type { News, NewsCategory } from '../services/types'
import './NewsPage.css'

const PAGE_SIZE = 6

export function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [news, setNews] = useState<News[]>([])
  const [categories, setCategories] = useState<NewsCategory[]>([])

  useEffect(() => {
    let mounted = true
    Promise.all([
      getNews({ is_published: true }),
      getNewsCategories(),
    ])
      .then(([newsList, categoryList]) => {
        if (!mounted) return
        setNews(newsList)
        setCategories(categoryList)
      })
      .catch(error => console.error('新闻数据加载失败', error))
    return () => { mounted = false }
  }, [])

  const filteredNews = activeCategory
    ? news.filter(n => n.category_id === activeCategory)
    : news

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
        <title>新闻资讯 - 锦囊信息</title>
        <meta name="description" content="锦囊信息新闻资讯，了解最新动态。" />
      </Helmet>

      <div className="news-page">
        <PageHeader
          title="新闻资讯"
          subtitle="了解锦囊信息的最新动态与技术洞察"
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
            {categories.map(cat => (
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
            {paginatedNews.map(newsItem => (
              <Link key={newsItem.id} to={`/news/${newsItem.id}`} className="news-list-item">
                <div className="news-list-image">
                  {newsItem.cover_image ? (
                    <img src={newsItem.cover_image} alt={newsItem.title_zh} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div className="image-placeholder landscape">
                      <span>{newsItem.category_name_zh || '新闻动态'}</span>
                    </div>
                  )}
                </div>
                <div className="news-list-content">
                  <div className="news-meta">
                    <span className="news-category">{newsItem.category_name_zh || '新闻动态'}</span>
                    <span className="news-date">{newsItem.published_at}</span>
                  </div>
                  <h3 className="news-title">{newsItem.title_zh}</h3>
                  <p className="news-summary">{newsItem.summary_zh}</p>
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
