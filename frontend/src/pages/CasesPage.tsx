import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { getCases } from '../services/contentApi'
import './CasesPage.css'

const PAGE_SIZE = 6

export function CasesPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [cases, setCases] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getCases({ is_active: true, page: currentPage, page_size: PAGE_SIZE })
      .then(result => {
        if (!mounted) return
        setCases(result.items)
        setTotal(result.total)
        setLoading(false)
      })
      .catch(err => {
        if (!mounted) return
        console.error('案例数据加载失败', err)
        setError('数据加载失败，请稍后重试')
        setLoading(false)
      })
    return () => { mounted = false }
  }, [currentPage])

  if (error) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>{error}</div>
  }

  return (
    <>
      <Helmet>
        <title>合作案例 - 锦囊信息</title>
        <meta name="description" content="锦囊信息行业案例与合作项目精选。" />
      </Helmet>
      <div className="cases-page">
        <PageHeader
          title="合作案例"
          subtitle="锦囊信息行业案例与合作项目精选"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '合作案例' },
          ]}
        />
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>加载中...</div>
          ) : (
            <>
              <div className="cases-grid">
                {cases.map(caseItem => (
                  <div key={caseItem.id} className="case-card">
                    <div className="case-image">
                      {caseItem.cover_image ? (
                        <img src={caseItem.cover_image} alt={caseItem.title_zh} style={{ width: '100%', height: '100%', objectFit: 'cover', aspectRatio: '16/10' }} />
                      ) : (
                        <div className="image-placeholder" style={{ aspectRatio: '16/10' }}>
                          <span>{caseItem.title_zh}</span>
                        </div>
                      )}
                    </div>
                    <div className="case-info">
                      <h3 className="case-title">{caseItem.title_zh}</h3>
                      <p className="case-desc">{caseItem.description_zh}</p>
                      <span className="case-date">{caseItem.created_at}</span>
                    </div>
                  </div>
                ))}
                {cases.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '2rem 0', color: '#999' }}>暂无案例</div>
                )}
              </div>
              <Pagination
                current={currentPage}
                total={total}
                pageSize={PAGE_SIZE}
                onChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>
    </>
  )
}
