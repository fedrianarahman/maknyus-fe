import type { PaymentStatus } from '@/types/transactions'

const cfg: Record<PaymentStatus, string> = {
  Lunas:   'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Batal:   'bg-red-100 text-red-600',
}

export default function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cfg[status]}`}>
      {status}
    </span>
  )
}
