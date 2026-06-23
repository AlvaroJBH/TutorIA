import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types/user';
import { login as loginService } from '@/services/authService';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      error: null,
      isAuthenticated: false,
      login: async (email) => {
        set({ loading: true, error: null });
        try {
          const user = await loginService(email);
          set({ user, loading: false, isAuthenticated: true });
        } catch (e) {
          set({ error: (e as Error).message, loading: false });
        }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'tutoria-auth' },
  ),
);
