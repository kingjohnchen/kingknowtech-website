export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
}

export interface Product {
  id: number
  name_zh: string
  name_en: string
  brief_zh: string
  brief_en: string
  description_zh: string
  description_en: string
  price: number
  cover_image: string
  category_id: number
  is_featured: boolean
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface ProductCategory {
  id: number
  name_zh: string
  name_en: string
  description_zh: string
  description_en: string
  cover_image: string
  parent_id: number | null
  sort_order: number
  is_active: boolean
  children?: ProductCategory[]
}

export interface News {
  id: number
  title_zh: string
  title_en: string
  summary_zh: string
  summary_en: string
  content_zh: string
  content_en: string
  cover_image: string
  category_id: number
  slug: string
  is_published: boolean
  published_at: string
  created_at: string
  updated_at: string
  category_name_zh?: string
}

export interface NewsCategory {
  id: number
  name_zh: string
  name_en: string
  description_zh: string
  description_en: string
  sort_order: number
  is_active: boolean
}

export interface Store {
  id: number
  name: string
  address: string
  phone: string
  latitude: number
  longitude: number
  business_hours: string
  province: string
  city: string
  district: string
  cover_image: string
  is_active: boolean
}

export interface CaseItem {
  id: number
  title_zh: string
  title_en: string
  description_zh: string
  description_en: string
  cover_image: string
  slug: string
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
  images?: CaseImage[]
  products?: Product[]
}

export interface CaseImage {
  id: number
  case_id: number
  image_url: string
  description_zh: string
  description_en: string
  sort_order: number
}

export interface Recruitment {
  id: number
  title_zh: string
  title_en: string
  channel: string
  job_type: string
  department: string
  location: string
  education: string
  experience_years: number
  salary_min: number
  salary_max: number
  responsibilities_zh: string
  responsibilities_en: string
  requirements_zh: string
  requirements_en: string
  benefits_zh: string
  benefits_en: string
  is_active: boolean
}

export interface Banner {
  id: number
  title_zh: string
  title_en: string
  subtitle_zh: string
  subtitle_en: string
  image_url: string
  link_url: string
  link_text_zh: string
  link_text_en: string
  sort_order: number
  is_active: boolean
}

export interface Milestone {
  id: number
  year: string
  title_zh: string
  title_en: string
  description_zh: string
  description_en: string
  sort_order: number
}

export interface CampusTimeline {
  id: number
  stage_zh: string
  stage_en: string
  month: string
  sort_order: number
}

export interface CampusProject {
  id: number
  title_zh: string
  title_en: string
  content_zh: string
  content_en: string
  cover_image: string
  sort_order: number
  is_active: boolean
}

export interface FranchiseApplication {
  applicant_name: string
  phone: string
  email: string
  city: string
  investment_budget: string
  message?: string
}
