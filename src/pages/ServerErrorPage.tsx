import { useNavigate, useRouteError } from 'react-router'

import { Button } from '@/components/ui/button'
import ErrorPage from '@/components/feedback/ErrorPage'

/** Dipakai sebagai halaman /500 sekaligus errorElement untuk error tak terduga di router. */
export default function ServerErrorPage() {
  const navigate = useNavigate()
  const error = useRouteError()

  return (
    <ErrorPage
      code="500"
      title="Terjadi kesalahan"
      description="Ada masalah yang tidak terduga. Coba muat ulang halaman, dan hubungi admin jika masalah berlanjut."
    >
      <Button variant="outline" onClick={() => window.location.reload()}>
        Muat ulang
      </Button>
      <Button onClick={() => navigate('/', { replace: true })}>Ke beranda</Button>

      {import.meta.env.DEV && error instanceof Error && (
        <pre className="mt-4 w-full max-w-xl overflow-x-auto rounded-md border bg-background p-3 text-left text-xs text-destructive">
          {error.message}
        </pre>
      )}
    </ErrorPage>
  )
}
