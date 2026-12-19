import { Navigate, createBrowserRouter } from 'react-router'

import AppLayout from '@/components/layout/AppLayout'
import LoginPage from '@/features/auth/LoginPage'
import { GuestRoute, ProtectedRoute } from '@/features/auth/route-guards'
import DashboardPage from '@/pages/DashboardPage'
import ForbiddenPage from '@/pages/ForbiddenPage'
import NotFoundPage from '@/pages/NotFoundPage'
import ServerErrorPage from '@/pages/ServerErrorPage'
import KasirPage from '@/pages/KasirPage'
import ProductPage from '@/pages/ProductPage'
import TransaksiPage from '@/pages/TransaksiPage'
export const router = createBrowserRouter([
  {
    // error tak terduga di halaman mana pun -> tampilkan halaman 500
    errorElement: <ServerErrorPage />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" replace /> },

      // khusus tamu: kalau sudah login, dilempar ke /dashboard
      {
        element: <GuestRoute />,
        children: [{ path: '/login', element: <LoginPage /> }],
      },

      // wajib login: belum login, dilempar ke /login
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              { path: '/dashboard', element: <DashboardPage /> },
              { path: '/kasir', element: <KasirPage /> },
              { path: '/product', element: <ProductPage /> },
              { path: '/transaksi', element: <TransaksiPage /> },
              // Contoh membatasi per role nanti:
              // { element: <RoleRoute allow={['OWNER', 'SUPERADMIN']} />,
              //   children: [{ path: '/laporan', element: <LaporanPage /> }] },
            ],
          },
        ],
      },

      { path: '/403', element: <ForbiddenPage /> },
      { path: '/500', element: <ServerErrorPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
