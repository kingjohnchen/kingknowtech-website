import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: { id: number; username: string; realName: string; avatar: string | null } | null;
  permissions: string[];
  isSuperuser: boolean;
  setAuth: (data: {
    accessToken: string;
    refreshToken: string;
    user: { id: number; username: string; realName: string; avatar: string | null };
    permissions?: string[];
    isSuperuser?: boolean;
  }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      permissions: [],
      isSuperuser: false,
      setAuth: (data) =>
        set({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          user: data.user,
          permissions: data.permissions || [],
          isSuperuser: data.isSuperuser || false,
        }),
      logout: () => set({ accessToken: null, refreshToken: null, user: null, permissions: [], isSuperuser: false }),
    }),
    { name: 'kingknow-admin-auth' },
  ),
);
