import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { demoProducts, demoCategories } from '../services/demoData'
import './ProductsPage.css'

const PAGE_SIZE = 8

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

  const filteredProducts = activeCategory
    ? demoProducts.filter(p => p.category_id === activeCategory)
    : demoProducts

  const paginatedProducts = filteredProducts.slice(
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
        <title>产品中心 - 醇香咖啡</title>
        <meta name="description" content="醇香咖啡产品中心，精选全球优质咖啡豆，匠心烘焙每一杯。" />
      </Helmet>

      <div className="products-page">
        <PageHeader
          title="产品中心"
          subtitle="精选全球优质咖啡豆，传统工艺烘焙，呈现纯正风味"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '产品中心' },
          ]}
        />

        <div className="container">
          <div className="category-filter">
            <button
              className={`category-btn ${activeCategory === null ? 'active' : ''}`}
              onClick={() => handleCategoryChange(null)}
            >
              全部
            </button>
            {demoCategories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {cat.name_zh}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {paginatedProducts.map(product => (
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

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <p>暂无产品</p>
            </div>
          )}

          <Pagination
            current={currentPage}
            total={filteredProducts.length}
            pageSize={PAGE_SIZE}
            onChange={setCurrentPage}
          />
        </div>
      </div>
    </>
  )
}
