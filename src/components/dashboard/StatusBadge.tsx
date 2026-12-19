import type { Transaction } from '@/types/dashboard'

const config: Record<Transaction['status'], { bg: string; text: string; label: string }> = {
  Done:      { bg: 'bg-green-100',  text: 'text-green-700',  label: 'Selesai'   },
  Process:   { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Diproses'  },
  Cancelled: { bg: 'bg-red-100',    text: 'text-red-600',    label: 'Dibatalkan' },
}

export default function StatusBadge({ status }: { status: Transaction['status'] }) {
  const { bg, text, label } = config[status]
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${bg} ${text}`}>
      {label}
    </span>
  )
}
