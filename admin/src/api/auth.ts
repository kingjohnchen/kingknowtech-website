import request from '@/utils/request';

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  user: { id: number; username: string; realName: string; avatar: string | null };
  permissions?: string[];
}

export const authApi = {
  login: (data: LoginParams) => request.post<LoginResult>('/auth/login', data),
  refreshToken: (refreshToken: string) =>
    request.post<LoginResult>('/auth/refresh', { refreshToken }),
  logout: () => request.post('/auth/logout'),
};
