import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Role = 'SUPERADMIN' | 'OWNER' | 'CASHIER'

export interface AuthUser {
  id: string
  name: string
  username: string
  role: Role
}

interface AuthState {
  user: AuthUser | null
  setUser: (user: AuthUser) => void
  clear: () => void
}

/**
 * SEMENTARA: sesi disimpan di localStorage hanya karena backend belum ada.
 * Setelah backend siap, state ini diisi dari GET /auth/me (cookie httpOnly)
 * dan TIDAK dipersist lagi.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clear: () => set({ user: null }),
    }),
    { name: 'maknyus-auth' },
  ),
)
