import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { Pagination } from '../components/shared/Pagination'
import { getProductCategories, getProducts } from '../services/contentApi'
import type { Product, ProductCategory } from '../services/types'
import './ProductsPage.css'

const PAGE_SIZE = 8

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<ProductCategory[]>([])

  useEffect(() => {
    let mounted = true
    Promise.all([
      getProducts({ is_active: true }),
      getProductCategories(),
    ])
      .then(([productList, categoryList]) => {
        if (!mounted) return
        setProducts(productList)
        setCategories(categoryList)
      })
      .catch(error => console.error('产品数据加载失败', error))
    return () => { mounted = false }
  }, [])

  const filteredProducts = activeCategory
    ? products.filter(p => p.category_id === activeCategory)
    : products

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
        <title>产品服务 - 锦囊信息</title>
        <meta name="description" content="锦囊信息产品服务，精选全球优质技术，智慧未来每一杯。" />
      </Helmet>

      <div className="products-page">
        <PageHeader
          title="产品服务"
          subtitle="汇聚前沿技术与行业实践，为企业提供可靠的数字化产品与服务"
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '产品服务' },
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
            {categories.map(cat => (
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
                  {product.cover_image ? (
                    <img src={product.cover_image} alt={product.name_zh} className="product-cover" />
                  ) : (
                    <div className="image-placeholder square">
                      <span>{product.name_zh}</span>
                    </div>
                  )}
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
