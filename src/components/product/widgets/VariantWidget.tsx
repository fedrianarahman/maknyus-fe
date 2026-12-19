import type { ProductVariant } from '@/types/product'

interface VariantWidgetProps {
  label: ProductVariant
  emoji: string
  count: number
  active: boolean
  onSelect: (variant: ProductVariant) => void
}

export default function VariantWidget({ label, emoji, count, active, onSelect }: VariantWidgetProps) {
  return (
    <button
      onClick={() => onSelect(label)}
      className={[
        'flex items-center gap-3 rounded-md border px-4 py-3 text-left transition-all duration-200 w-full',
        active
          ? 'border-[#EE761D] bg-[#FFD4B5]'
          : 'border-[#EEEEEE] bg-white hover:border-orange-200 hover:bg-orange-50/50',
      ].join(' ')}
    >
      <span className="text-2xl select-none">{emoji}</span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold leading-tight text-[#1A1A1A]">{label}</p>
        <p className="text-[11px] text-[#8A8A8A]">{count} produk</p>
      </div>
    </button>
  )
}
