import { api } from './api'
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
  const items = await api.get<ProductCategory[]>(
    `/product-categories${toQuery({ is_active: true })}`,
  )
  return items.map(item => ({
    ...item,
    description_zh: asString(item.description_zh),
    description_en: asString(item.description_en),
    cover_image: asString(item.cover_image),
  }))
}

export async function getNewsCategories(): Promise<NewsCategory[]> {
  const items = await api.get<NewsCategory[]>(
    `/news-categories${toQuery({ is_active: true })}`,
  )
  return items.map(item => ({
    ...item,
    description_zh: asString(item.description_zh),
    description_en: asString(item.description_en),
  }))
}

export async function getProducts(params?: Query): Promise<Product[]> {
  const result = await api.get<{ items: any[] }>(
    `/products${toQuery({ ...params, page: 1, page_size: 100 })}`,
  )
  return (result.items || []).map(normalizeProduct)
}

export async function getProduct(id: number): Promise<Product> {
  const result = await api.get<any>(`/products/${id}`)
  return normalizeProduct(result)
}

export async function getNews(params?: Query): Promise<News[]> {
  const [result, categories] = await Promise.all([
    api.get<{ items: any[] }>(
      `/news${toQuery({ ...params, page: 1, page_size: 100 })}`,
    ),
    getNewsCategories(),
  ])
  return (result.items || []).map(item => withNewsCategory(normalizeNews(item), categories))
}

export async function getNewsItem(id: number): Promise<News> {
  const [item, categories] = await Promise.all([
    api.get<any>(`/news/${id}`),
    getNewsCategories(),
  ])
  return withNewsCategory(normalizeNews(item), categories)
}

export async function getStores(params?: Query): Promise<Store[]> {
  const result = await api.get<{ items: any[] }>(
    `/stores${toQuery({ ...params, page: 1, page_size: 100 })}`,
  )
  return (result.items || []).map(normalizeStore)
}

export async function getBanners(params?: Query): Promise<any[]> {
  const result = await api.get<{ items: any[] }>(
    `/banners${toQuery({ ...params, page: 1, page_size: 100 })}`,
  )
  return result.items || []
}

export async function getCases(params?: Query): Promise<{ items: any[]; total: number }> {
  const result = await api.get<{ items: any[]; total: number }>(
    `/cases${toQuery({ ...params, page: 1, page_size: 100 })}`,
  )
  return { items: result.items || [], total: result.total || 0 }
}

export async function getRecruitments(params?: Query): Promise<any[]> {
  const result = await api.get<{ items: any[] }>(
    `/recruitments${toQuery({ ...params, page: 1, page_size: 100 })}`,
  )
  return result.items || []
}

export async function getMilestones(): Promise<any[]> {
  throw new Error('API not implemented: milestones')
}

export async function getSiteConfigs(): Promise<Record<string, string>> {
  const configs = await api.get<{ key: string; value: string }[]>('/site-configs')
  const map: Record<string, string> = {}
  for (const c of configs) {
    map[c.key] = c.value
  }
  return map
}
