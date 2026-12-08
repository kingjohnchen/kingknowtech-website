import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { demoCases } from '../services/demoData'
import './CasesPage.css'

const PAGE_SIZE = 6

export function CasesPage() {
  const [currentPage, setCurrentPage] = useState(1)

  const paginatedCases = demoCases.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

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
          <div className="cases-grid">
            {paginatedCases.map(caseItem => (
              <div key={caseItem.id} className="case-card">
                <div className="case-image">
                  <div className="image-placeholder" style={{ aspectRatio: '16/10' }}>
                    <span>{caseItem.title_zh}</span>
                  </div>
                </div>
                <div className="case-info">
                  <h3 className="case-title">{caseItem.title_zh}</h3>
                  <p className="case-desc">{caseItem.description_zh}</p>
                  <span className="case-date">{caseItem.created_at}</span>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            current={currentPage}
            total={demoCases.length}
            pageSize={PAGE_SIZE}
            onChange={setCurrentPage}
          />
        </div>
      </div>
    </>
  )
}
