import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import ErrorPage from '@/components/feedback/ErrorPage'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <ErrorPage
      code="404"
      title="Halaman tidak ditemukan"
      description="Alamat yang kamu buka tidak ada atau sudah dipindahkan."
    >
      <Button onClick={() => navigate('/', { replace: true })}>Kembali ke beranda</Button>
    </ErrorPage>
  )
}
