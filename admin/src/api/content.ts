import type { AxiosResponse } from 'axios';
import request from '@/utils/request';
import { useAuthStore } from '@/stores/auth';

export interface ListResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
}

export interface CategoryOption {
  id: number;
  name_zh: string;
  name_en: string;
}

export interface AdminProduct {
  id: number;
  name_zh: string;
  name_en: string;
  brief_zh?: string;
  description_zh?: string;
  category_id: number;
  price: number;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export interface AdminNews {
  id: number;
  title_zh: string;
  title_en?: string;
  summary_zh?: string;
  content_zh?: string;
  category_id: number;
  is_published: boolean;
  published_at?: string;
  created_at?: string;
}

export interface AdminStore {
  id: number;
  name: string;
  address: string;
  phone?: string;
  province?: string;
  city?: string;
  district?: string;
  business_hours?: string;
  is_active: boolean;
}

export interface AdminCase {
  id: number;
  title_zh: string;
  title_en?: string;
  description_zh?: string;
  description_en?: string;
  cover_image?: string;
  slug?: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
}

export interface AdminRecruitment {
  id: number;
  title_zh: string;
  title_en: string;
  channel: string;
  job_type: string;
  department?: string;
  location?: string;
  education?: string;
  experience_years: number;
  salary_min?: number;
  salary_max?: number;
  responsibilities_zh?: string;
  responsibilities_en?: string;
  requirements_zh?: string;
  requirements_en?: string;
  benefits_zh?: string;
  benefits_en?: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AdminMilestone {
  id: number;
  event_date: string;
  title_zh: string;
  title_en: string;
  description_zh?: string;
  description_en?: string;
  image_url?: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export type ProductPayload = Omit<AdminProduct, 'id' | 'created_at'>;
export type NewsPayload = Omit<AdminNews, 'id' | 'published_at' | 'created_at'>;
export type StorePayload = Omit<AdminStore, 'id'>;
export type CasePayload = Omit<AdminCase, 'id' | 'created_at'>;
export type RecruitmentPayload = Omit<AdminRecruitment, 'id' | 'created_at' | 'updated_at'>;
export type MilestonePayload = Omit<AdminMilestone, 'id' | 'created_at' | 'updated_at'>;
export interface AdminBanner {
  id: number;
  title_zh: string;
  title_en: string;
  subtitle_zh?: string | null;
  subtitle_en?: string | null;
  image_url: string;
  link_url?: string | null;
  position: string;
  sort_order: number;
  is_active: boolean;
  created_by?: number | null;
  created_at: string;
  updated_at: string;
}
export type BannerPayload = Omit<AdminBanner, 'id' | 'created_by' | 'created_at' | 'updated_at'>;

export function isDemoMode(): boolean {
  return useAuthStore.getState().accessToken === 'demo-token';
}

export function getErrorMessage(error: unknown): string {
  const err = error as { response?: { data?: { detail?: unknown } }; message?: string };
  const detail = err?.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map(item => String((item as { msg?: string }).msg || item)).join('；');
  return err?.message || '操作失败';
}

function ensureApiMode(): void {
  if (isDemoMode()) {
    throw new Error('演示模式未连接数据库，请使用正式账号登录后再操作');
  }
}

function unwrap<T>(promise: Promise<AxiosResponse<T>>): Promise<T> {
  return promise.then(response => response as unknown as T);
}

export const contentApi = {
  getProductCategories: () => unwrap<CategoryOption[]>(request.get<CategoryOption[]>('/product-categories')),
  getNewsCategories: () => unwrap<CategoryOption[]>(request.get<CategoryOption[]>('/news-categories')),

  listProducts: () => { ensureApiMode(); return unwrap<ListResponse<AdminProduct>>(request.get<ListResponse<AdminProduct>>('/products', { params: { page: 1, page_size: 100 } })); },
  createProduct: (data: ProductPayload) => { ensureApiMode(); return unwrap<AdminProduct>(request.post<AdminProduct>('/products', data)); },
  updateProduct: (id: number, data: ProductPayload) => { ensureApiMode(); return unwrap<AdminProduct>(request.put<AdminProduct>(`/products/${id}`, data)); },
  deleteProduct: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/products/${id}`)); },

  listNews: () => { ensureApiMode(); return unwrap<ListResponse<AdminNews>>(request.get<ListResponse<AdminNews>>('/news', { params: { page: 1, page_size: 100 } })); },
  createNews: (data: NewsPayload) => { ensureApiMode(); return unwrap<AdminNews>(request.post<AdminNews>('/news', data)); },
  updateNews: (id: number, data: NewsPayload) => { ensureApiMode(); return unwrap<AdminNews>(request.put<AdminNews>(`/news/${id}`, data)); },
  deleteNews: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/news/${id}`)); },

  listStores: () => { ensureApiMode(); return unwrap<ListResponse<AdminStore>>(request.get<ListResponse<AdminStore>>('/stores', { params: { page: 1, page_size: 100 } })); },
  createStore: (data: StorePayload) => { ensureApiMode(); return unwrap<AdminStore>(request.post<AdminStore>('/stores', data)); },
  updateStore: (id: number, data: StorePayload) => { ensureApiMode(); return unwrap<AdminStore>(request.put<AdminStore>(`/stores/${id}`, data)); },
  deleteStore: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/stores/${id}`)); },

  listCases: () => { ensureApiMode(); return unwrap<ListResponse<AdminCase>>(request.get<ListResponse<AdminCase>>('/cases', { params: { page: 1, page_size: 100 } })); },
  createCase: (data: CasePayload) => { ensureApiMode(); return unwrap<AdminCase>(request.post<AdminCase>('/cases', data)); },
  updateCase: (id: number, data: CasePayload) => { ensureApiMode(); return unwrap<AdminCase>(request.put<AdminCase>(`/cases/${id}`, data)); },
  deleteCase: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/cases/${id}`)); },

  listRecruitments: () => { ensureApiMode(); return unwrap<ListResponse<AdminRecruitment>>(request.get<ListResponse<AdminRecruitment>>('/recruitments', { params: { page: 1, page_size: 100 } })); },
  createRecruitment: (data: RecruitmentPayload) => { ensureApiMode(); return unwrap<AdminRecruitment>(request.post<AdminRecruitment>('/recruitments', data)); },
  updateRecruitment: (id: number, data: Partial<RecruitmentPayload>) => { ensureApiMode(); return unwrap<AdminRecruitment>(request.put<AdminRecruitment>(`/recruitments/${id}`, data)); },
  deleteRecruitment: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/recruitments/${id}`)); },

  listMilestones: () => { ensureApiMode(); return unwrap<ListResponse<AdminMilestone>>(request.get<ListResponse<AdminMilestone>>('/milestones', { params: { page: 1, page_size: 100 } })); },
  createMilestone: (data: MilestonePayload) => { ensureApiMode(); return unwrap<AdminMilestone>(request.post<AdminMilestone>('/milestones', data)); },
  updateMilestone: (id: number, data: Partial<MilestonePayload>) => { ensureApiMode(); return unwrap<AdminMilestone>(request.put<AdminMilestone>(`/milestones/${id}`, data)); },
  deleteMilestone: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/milestones/${id}`)); },
  listBanners: () => { ensureApiMode(); return unwrap<ListResponse<AdminBanner>>(request.get<ListResponse<AdminBanner>>('/banners', { params: { page: 1, page_size: 100 } })); },
  createBanner: (data: BannerPayload) => { ensureApiMode(); return unwrap<AdminBanner>(request.post<AdminBanner>('/banners', data)); },
  updateBanner: (id: number, data: Partial<BannerPayload>) => { ensureApiMode(); return unwrap<AdminBanner>(request.put<AdminBanner>(`/banners/${id}`, data)); },
  deleteBanner: (id: number) => { ensureApiMode(); return unwrap<void>(request.delete<void>(`/banners/${id}`)); },
};

export interface UploadImageResponse {
  url: string;
  filename: string;
}

export async function uploadImage(file: File): Promise<UploadImageResponse> {
  const formData = new FormData();
  formData.append('file', file);
  return unwrap<UploadImageResponse>(
    request.post<UploadImageResponse>('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  );
}
