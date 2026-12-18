import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import ErrorPage from '@/components/feedback/ErrorPage'

export default function ForbiddenPage() {
  const navigate = useNavigate()

  return (
    <ErrorPage
      code="403"
      title="Akses ditolak"
      description="Akun kamu tidak punya izin untuk membuka halaman ini. Hubungi pemilik warung jika kamu merasa ini keliru."
    >
      <Button variant="outline" onClick={() => navigate(-1)}>
        Kembali
      </Button>
      <Button onClick={() => navigate('/', { replace: true })}>Ke beranda</Button>
    </ErrorPage>
  )
}
