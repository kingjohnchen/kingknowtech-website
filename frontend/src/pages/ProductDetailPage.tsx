import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { demoProducts, demoCategories } from '../services/demoData'
import './ProductsPage.css'

export function ProductDetailPage() {
  const { id } = useParams()
  const product = demoProducts.find(p => p.id === Number(id))
  const category = product ? demoCategories.find(c => c.id === product.category_id) : null

  if (!product) {
    return (
      <>
        <Helmet><title>产品不存在 - 醇香咖啡</title></Helmet>
        <div className="products-page">
          <PageHeader
            title="产品不存在"
            subtitle="未找到该产品"
            breadcrumbs={[{ label: '首页', path: '/' }, { label: '产品中心', path: '/products' }, { label: '产品不存在' }]}
          />
          <div className="container" style={{ textAlign: 'center', padding: '64px 0' }}>
            <p>该产品不存在或已下架</p>
            <Link to="/products" className="btn btn-outline" style={{ marginTop: 24, display: 'inline-block' }}>
              返回产品中心
            </Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>{product.name_zh} - 醇香咖啡</title>
        <meta name="description" content={product.brief_zh} />
      </Helmet>

      <div className="products-page">
        <PageHeader
          title={product.name_zh}
          subtitle={product.brief_zh}
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '产品中心', path: '/products' },
            { label: product.name_zh },
          ]}
        />

        <div className="container">
          <div className="product-detail">
            <div className="product-detail-grid">
              <div className="product-detail-image">
                <div className="image-placeholder">
                  <span>{product.name_zh}</span>
                </div>
              </div>
              <div className="product-detail-info">
                <h1>{product.name_zh}</h1>
                <p className="product-detail-price">&yen;{product.price}</p>
                <p className="product-detail-desc">{product.description_zh}</p>
                <dl className="product-detail-meta">
                  <dt>产品分类</dt>
                  <dd>{category?.name_zh || '-'}</dd>
                  <dt>英文名称</dt>
                  <dd>{product.name_en}</dd>
                  {product.is_featured && (
                    <>
                      <dt>特色</dt>
                      <dd>招牌推荐</dd>
                    </>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
