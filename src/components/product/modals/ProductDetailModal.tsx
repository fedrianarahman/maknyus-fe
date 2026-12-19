import { X } from 'lucide-react'
import { formatRupiah } from '@/lib/format'
import type { Product } from '@/types/product'
import StatusBadge from '../table/StatusBadge'

interface ProductDetailModalProps {
  product: Product
  onClose: () => void
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const fields = [
    { label: 'Nama Product', value: product.name },
    { label: 'Harga',        value: formatRupiah(product.price) },
    { label: 'Variant',      value: product.variant },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">
          <h2 className="text-base font-bold text-[#1A1A1A]">Detail Product</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-[#F8F9FB] transition-colors"
          >
            <X className="size-4 text-[#8A8A8A]" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Photo */}
          <div className="flex justify-center">
            {product.photo ? (
              <img
                src={product.photo}
                alt={product.name}
                className="h-28 w-28 rounded-2xl object-cover border border-[#EEEEEE]"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-orange-50 border border-[#EEEEEE] text-5xl select-none">
                🍽️
              </div>
            )}
          </div>

          {/* Text fields */}
          {fields.map(({ label, value }) => (
            <div key={label}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8A8A8A]">
                {label}
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#1A1A1A]">{value}</p>
            </div>
          ))}

          {/* Status */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8A8A8A]">
              Status
            </p>
            <div className="mt-1">
              <StatusBadge status={product.status} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-[#EEEEEE] px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-[#EEEEEE] bg-white px-5 py-2 text-sm font-medium text-[#1A1A1A] hover:bg-[#F8F9FB] transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
