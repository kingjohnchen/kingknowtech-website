import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { PageHeader } from '../components/shared/PageHeader'
import { getProduct, getProductCategories } from '../services/contentApi'
import type { Product, ProductCategory } from '../services/types'
import './ProductsPage.css'

export function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [categories, setCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const productId = Number(id)
    setLoading(true)
    Promise.all([
      getProduct(productId),
      getProductCategories(),
    ])
      .then(([item, categoryList]) => {
        if (!mounted) return
        setProduct(item)
        setCategories(categoryList)
      })
      .catch(error => {
        console.error('产品详情加载失败', error)
        if (mounted) setProduct(null)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => { mounted = false }
  }, [id])

  const category = product ? categories.find(c => c.id === product.category_id) : null

  if (loading) {
    return (
      <>
        <Helmet><title>加载中 - 锦囊信息</title></Helmet>
        <div className="products-page"><div className="container" style={{ padding: '64px 0' }}>加载中...</div></div>
      </>
    )
  }

  if (!product) {
    return (
      <>
        <Helmet><title>产品不存在 - 锦囊信息</title></Helmet>
        <div className="products-page">
          <PageHeader
            title="产品不存在"
            subtitle="未找到该产品"
            breadcrumbs={[{ label: '首页', path: '/' }, { label: '产品服务', path: '/products' }, { label: '产品不存在' }]}
          />
          <div className="container" style={{ textAlign: 'center', padding: '64px 0' }}>
            <p>该产品不存在或已下架</p>
            <Link to="/products" className="btn btn-outline" style={{ marginTop: 24, display: 'inline-block' }}>
              返回产品服务
            </Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>{product.name_zh} - 锦囊信息</title>
        <meta name="description" content={product.brief_zh} />
      </Helmet>

      <div className="products-page">
        <PageHeader
          title={product.name_zh}
          subtitle={product.brief_zh}
          breadcrumbs={[
            { label: '首页', path: '/' },
            { label: '产品服务', path: '/products' },
            { label: product.name_zh },
          ]}
        />

        <div className="container">
          <div className="product-detail">
            <div className="product-detail-grid">
              <div className="product-detail-image">
                {product.cover_image ? (
                  <img src={product.cover_image} alt={product.name_zh} className="product-cover" />
                ) : (
                  <div className="image-placeholder">
                    <span>{product.name_zh}</span>
                  </div>
                )}
              </div>
              <div className="product-detail-info">
                <h1>{product.name_zh}</h1>
                <p className="product-detail-price">&yen;{product.price} 起</p>
                <p className="product-detail-desc">{product.description_zh}</p>
                <dl className="product-detail-meta">
                  <dt>服务分类</dt>
                  <dd>{category?.name_zh || '-'}</dd>
                  <dt>英文名称</dt>
                  <dd>{product.name_en}</dd>
                  {product.is_featured && (
                    <>
                      <dt>特色</dt>
                      <dd>核心服务</dd>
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
