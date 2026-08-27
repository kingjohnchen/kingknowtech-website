import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>页面未找到 - 醇香咖啡</title>
      </Helmet>

      <div className="not-found-page">
        <div className="not-found-content">
          <h1 className="not-found-code">404</h1>
          <h2 className="not-found-title">页面未找到</h2>
          <p className="not-found-desc">
            抱歉，您访问的页面不存在或已被移除。
          </p>
          <Link to="/" className="btn btn-primary">
            返回首页
          </Link>
        </div>
      </div>
    </>
  )
}
