import type { ReactNode } from 'react'

interface ErrorPageProps {
  code: string
  title: string
  description: string
  children?: ReactNode
}

/** Tampilan dasar untuk halaman 403 / 404 / 500. */
export default function ErrorPage({ code, title, description, children }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-muted/40 p-6 text-center">
      <p className="text-7xl font-bold tracking-tight text-primary/20">{code}</p>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
      {children && <div className="mt-2 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  )
}
