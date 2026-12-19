import type { ProductStatus } from '@/types/product'

const styles: Record<ProductStatus, string> = {
  Tersedia:        'bg-green-100 text-green-700',
  'Tidak Tersedia':'bg-red-100   text-red-600',
  Habis:           'bg-yellow-100 text-yellow-700',
}

interface StatusBadgeProps {
  status: ProductStatus
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  )
}
