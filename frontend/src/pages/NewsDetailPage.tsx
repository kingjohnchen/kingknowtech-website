import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { demoNews } from '../services/demoData'
import './NewsPage.css'

export function NewsDetailPage() {
  const { id } = useParams()
  const newsItem = demoNews.find(n => n.id === Number(id))

  if (!newsItem) {
    return (
      <>
        <Helmet><title>新闻不存在 - 醇香咖啡</title></Helmet>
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
        <title>{newsItem.title_zh} - 醇香咖啡</title>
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
            <div className="news-detail-header">
              <h1 className="news-detail-title">{newsItem.title_zh}</h1>
              <div className="news-detail-meta">
                <span className="news-category">{newsItem.category_name_zh}</span>
                <span>{newsItem.published_at}</span>
              </div>
            </div>
            <div
              className="news-detail-content"
              dangerouslySetInnerHTML={{ __html: newsItem.content_zh }}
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
