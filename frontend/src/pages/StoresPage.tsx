import { useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { getStores } from '../services/contentApi'
import type { Store } from '../services/types'
import './StoresPage.css'

const PAGE_SIZE = 6

export function StoresPage() {
  const [city, setCity] = useState('')
  const [keyword, setKeyword] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [stores, setStores] = useState<Store[]>([])

  useEffect(() => {
    let mounted = true
    getStores({ is_active: true })
      .then(items => { if (mounted) setStores(items) })
      .catch(error => console.error('网点数据加载失败', error))
    return () => { mounted = false }
  }, [])

  const CITIES = useMemo(
    () => [...new Set(stores.filter(s => s.is_active).map(s => s.city))],
    [stores]
  )

  const filteredStores = stores.filter(store => {
    if (!store.is_active) return false
    const matchCity = !city || store.city === city
    const matchKeyword = !keyword ||
      store.name.includes(keyword) ||
      store.address.includes(keyword)
    return matchCity && matchKeyword
  })

  const paginatedStores = filteredStores.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const handleSearch = () => {
    setCurrentPage(1)
  }

  return (
    <>
      <Helmet>
        <title>服务网点 - 锦囊信息</title>
        <meta name="description" content="查找您附近的锦囊信息网点。" />
      </Helmet>

      <div className="stores-page">
        <PageHeader
          title="服务网点"
          subtitle="查找您身边的锦囊信息分支机构"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '服务网点' },
          ]}
        />

        <div className="container">
          <div className="store-search">
            <select
              className="search-select"
              value={city}
              onChange={(e) => { setCity(e.target.value); setCurrentPage(1) }}
            >
              <option value="">全部城市</option>
              {CITIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              className="search-input"
              placeholder="输入网点名称或地址"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>
              搜索
            </button>
          </div>

          <div className="stores-grid">
            {paginatedStores.map(store => (
              <div key={store.id} className="store-card">
                <div className="store-card-header">
                  <h3 className="store-name">{store.name}</h3>
                </div>
                <div className="store-card-body">
                  <div className="store-info-item">
                    <span className="store-icon">&#x1F4CD;</span>
                    <span>{store.address}</span>
                  </div>
                  <div className="store-info-item">
                    <span className="store-icon">&#x1F4DE;</span>
                    <span>{store.phone}</span>
                  </div>
                  <div className="store-info-item">
                    <span className="store-icon">&#x1F552;</span>
                    <span>{store.business_hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredStores.length === 0 && (
            <div className="empty-state">
              <p>暂无匹配的网点</p>
            </div>
          )}

          <Pagination
            current={currentPage}
            total={filteredStores.length}
            pageSize={PAGE_SIZE}
            onChange={setCurrentPage}
          />
        </div>
      </div>
    </>
  )
}
