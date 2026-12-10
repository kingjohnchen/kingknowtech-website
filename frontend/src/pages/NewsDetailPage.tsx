import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { getNewsItem } from '../services/contentApi'
import type { News } from '../services/types'
import './NewsPage.css'

export function NewsDetailPage() {
  const { id } = useParams()
  const [newsItem, setNewsItem] = useState<News | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getNewsItem(Number(id))
      .then(item => { if (mounted) setNewsItem(item) })
      .catch(error => {
        console.error('新闻详情加载失败', error)
        if (mounted) setNewsItem(null)
      })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [id])

  if (loading) {
    return (
      <>
        <Helmet><title>加载中 - 锦囊信息</title></Helmet>
        <div className="news-page"><div className="container" style={{ padding: '64px 0' }}>加载中...</div></div>
      </>
    )
  }

  if (!newsItem) {
    return (
      <>
        <Helmet><title>新闻不存在 - 锦囊信息</title></Helmet>
        <div className="news-page">
          <PageHeader
            title="新闻不存在"
            subtitle="未找到该新闻"
            breadcrumbs={[{ label: '首页', path: '/' }, { label: '新闻资讯', path: '/news' }, { label: '新闻不存在' }]}
          />
          <div className="container" style={{ textAlign: 'center', padding: '64px 0' }}>
            <p>该新闻不存在或已删除</p>
            <Link to="/news" className="btn btn-outline" style={{ marginTop: 24, display: 'inline-block' }}>
              返回新闻列表
            </Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>{newsItem.title_zh} - 锦囊信息</title>
        <meta name="description" content={newsItem.summary_zh} />
      </Helmet>

      <div className="news-page">
        <PageHeader
          title="新闻资讯"
          subtitle={newsItem.category_name_zh || ''}
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '新闻资讯', path: '/news' },
            { label: newsItem.title_zh },
          ]}
        />

        <div className="container">
          <article className="news-detail">
            {newsItem.cover_image && (
              <div className="news-detail-cover" style={{ marginBottom: '24px' }}>
                <img src={newsItem.cover_image} alt={newsItem.title_zh} style={{ width: '100%', maxHeight: '480px', objectFit: 'cover', borderRadius: '8px' }} />
              </div>
            )}
            <div className="news-detail-header">
              <h1 className="news-detail-title">{newsItem.title_zh}</h1>
              <div className="news-detail-meta">
                <span className="news-category">{newsItem.category_name_zh || '新闻动态'}</span>
                <span>{newsItem.published_at}</span>
              </div>
            </div>
            <div
              className="news-detail-content"
              dangerouslySetInnerHTML={{ __html: newsItem.content_zh || '' }}
            />
            <Link to="/news" className="news-back">
              &larr; 返回新闻列表
            </Link>
          </article>
        </div>
      </div>
    </>
  )
}
