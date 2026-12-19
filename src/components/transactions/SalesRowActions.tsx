import { useEffect, useRef, useState } from 'react'
import { Eye, MoreVertical, Pencil, Printer } from 'lucide-react'
import type { SaleTransaction } from '@/types/transactions'

interface Props {
  tx: SaleTransaction
  onView:  () => void
  onEdit:  () => void
  onPrint: () => void
}

export default function SalesRowActions({ onView, onEdit, onPrint }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const item = (Icon: React.ElementType, label: string, onClick: () => void, danger?: boolean) => (
    <button
      onClick={() => { onClick(); setOpen(false) }}
      className={`flex w-full items-center gap-2 px-3 py-2 text-xs transition-colors hover:bg-neutral-50 ${danger ? 'text-red-600' : 'text-neutral-700'}`}
    >
      <Icon className="size-3.5" /> {label}
    </button>
  )

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex size-7 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 transition-colors"
      >
        <MoreVertical className="size-4" />
      </button>

      {open && (
        <div className="absolute right-0 top-8 z-50 w-40 rounded-xl border border-neutral-100 bg-white py-1 shadow-lg">
          {item(Eye,     'View Detail', onView)}
          {item(Pencil,  'Edit',        onEdit)}
          {item(Printer, 'Cetak',       onPrint)}
        </div>
      )}
    </div>
  )
}
