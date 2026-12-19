import { VARIANT_LIST, type ProductVariant } from '@/types/product'
import VariantWidget from './VariantWidget'

interface VariantMenuProps {
  selected: ProductVariant
  counts: Record<ProductVariant, number>
  onSelect: (variant: ProductVariant) => void
}

export default function VariantMenu({ selected, counts, onSelect }: VariantMenuProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {VARIANT_LIST.map(({ label, emoji }) => (
        <VariantWidget
          key={label}
          label={label}
          emoji={emoji}
          count={counts[label]}
          active={selected === label}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
