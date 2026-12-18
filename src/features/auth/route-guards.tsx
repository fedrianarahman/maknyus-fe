import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore, type Role } from './auth-store'

/** Halaman yang wajib login. Belum login -> /login (ingat tujuan awal). */
export function ProtectedRoute() {
  const user = useAuthStore((s) => s.user)
  const location = useLocation()

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

/** Halaman khusus tamu (login). Sudah login -> langsung ke dashboard. */
export function GuestRoute() {
  const user = useAuthStore((s) => s.user)

  if (user) return <Navigate to="/dashboard" replace />
  return <Outlet />
}

/** Batasi per role. Role tidak cocok -> /403. Dipakai di router nanti. */
export function RoleRoute({ allow }: { allow: Role[] }) {
  const user = useAuthStore((s) => s.user)

  if (!user || !allow.includes(user.role)) return <Navigate to="/403" replace />
  return <Outlet />
}
