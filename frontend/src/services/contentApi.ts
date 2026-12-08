import { ApiError, api } from './api'
import {
  demoCategories,
  demoNews,
  demoNewsCategories,
  demoProducts,
  demoStores,
} from './demoData'
import type {
  News,
  NewsCategory,
  Product,
  ProductCategory,
  Store,
} from './types'

type QueryValue = string | number | boolean | undefined
type Query = Record<string, QueryValue>

function toQuery(params?: Query): string {
  if (!params) return ''
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') search.set(key, String(value))
  })
  const query = search.toString()
  return query ? `?${query}` : ''
}

async function getWithFallback<T>(path: string, params: Query | undefined, fallback: T): Promise<T> {
  try {
    return await api.get<T>(`${path}${toQuery(params)}`)
  } catch (error) {
    // 404 是接口的明确结果（例如后台已删除），不能被本地演示数据覆盖
    if (error instanceof ApiError && error.status === 404) throw error
    console.warn(`[contentApi] ${path} 不可用，使用本地演示数据`, error)
    return fallback
  }
}

function asString(value: unknown): string {
  return value === null || value === undefined ? '' : String(value)
}

function normalizeProduct(item: any): Product {
  return {
    ...item,
    name_zh: asString(item.name_zh),
    name_en: asString(item.name_en),
    brief_zh: asString(item.brief_zh),
    brief_en: asString(item.brief_en),
    description_zh: asString(item.description_zh),
    description_en: asString(item.description_en),
    cover_image: asString(item.cover_image),
    price: Number(item.price) || 0,
    created_at: asString(item.created_at),
    updated_at: asString(item.updated_at),
  }
}

function normalizeNews(item: any): News {
  return {
    ...item,
    title_en: asString(item.title_en),
    summary_zh: asString(item.summary_zh),
    summary_en: asString(item.summary_en),
    content_zh: asString(item.content_zh),
    content_en: asString(item.content_en),
    cover_image: asString(item.cover_image),
    slug: asString(item.slug),
    published_at: asString(item.published_at).slice(0, 10),
    created_at: asString(item.created_at),
    updated_at: asString(item.updated_at),
  }
}

function normalizeStore(item: any): Store {
  return {
    ...item,
    phone: asString(item.phone),
    business_hours: asString(item.business_hours),
    province: asString(item.province),
    city: asString(item.city),
    district: asString(item.district),
    cover_image: asString(item.cover_image),
    latitude: Number(item.latitude) || 0,
    longitude: Number(item.longitude) || 0,
  }
}

function withNewsCategory(news: News, categories: NewsCategory[]): News {
  return {
    ...news,
    category_name_zh: news.category_name_zh || categories.find(c => c.id === news.category_id)?.name_zh || '',
  }
}

export async function getProductCategories(): Promise<ProductCategory[]> {
  const items = await getWithFallback<ProductCategory[]>(
    '/product-categories',
    { is_active: true },
    demoCategories,
  )
  return items.map(item => ({
    ...item,
    description_zh: asString(item.description_zh),
    description_en: asString(item.description_en),
    cover_image: asString(item.cover_image),
  }))
}

export async function getNewsCategories(): Promise<NewsCategory[]> {
  const items = await getWithFallback<NewsCategory[]>(
    '/news-categories',
    { is_active: true },
    demoNewsCategories,
  )
  return items.map(item => ({
    ...item,
    description_zh: asString(item.description_zh),
    description_en: asString(item.description_en),
  }))
}

export async function getProducts(params?: Query): Promise<Product[]> {
  const fallback = demoProducts.filter(product => {
    if (params?.is_active === true && !product.is_active) return false
    if (params?.is_featured === true && !product.is_featured) return false
    if (params?.category_id && product.category_id !== Number(params.category_id)) return false
    return true
  })
  const result = await getWithFallback<{ items: any[] }>(
    '/products',
    { ...params, page: 1, page_size: 100 },
    { items: fallback },
  )
  return (result.items || []).map(normalizeProduct)
}

export async function getProduct(id: number): Promise<Product> {
  const fallback = demoProducts.find(product => product.id === id)
  if (!fallback) {
    return api.get<any>(`/products/${id}`).then(normalizeProduct)
  }
  const result = await getWithFallback<any>(`/products/${id}`, undefined, fallback)
  return normalizeProduct(result)
}

export async function getNews(params?: Query): Promise<News[]> {
  const fallback = demoNews.filter(news => {
    if (params?.is_published === true && !news.is_published) return false
    if (params?.category_id && news.category_id !== Number(params.category_id)) return false
    return true
  })
  const [result, categories] = await Promise.all([
    getWithFallback<{ items: any[] }>(
      '/news',
      { ...params, page: 1, page_size: 100 },
      { items: fallback },
    ),
    getNewsCategories(),
  ])
  return (result.items || []).map(item => withNewsCategory(normalizeNews(item), categories))
}

export async function getNewsItem(id: number): Promise<News> {
  const fallback = demoNews.find(news => news.id === id)
  const [item, categories] = await Promise.all([
    fallback
      ? getWithFallback<any>(`/news/${id}`, undefined, fallback)
      : api.get<any>(`/news/${id}`),
    getNewsCategories(),
  ])
  return withNewsCategory(normalizeNews(item), categories)
}

export async function getStores(params?: Query): Promise<Store[]> {
  const fallback = demoStores.filter(store => {
    if (params?.is_active === true && !store.is_active) return false
    if (params?.city && store.city !== String(params.city)) return false
    return true
  })
  const result = await getWithFallback<{ items: any[] }>(
    '/stores',
    { ...params, page: 1, page_size: 100 },
    { items: fallback },
  )
  return (result.items || []).map(normalizeStore)
}
