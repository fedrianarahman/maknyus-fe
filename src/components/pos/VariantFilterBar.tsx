import type { MenuVariant } from '@/types/pos'

const VARIANTS: MenuVariant[] = ['Bakso', 'Bakso Aci', 'Bakmi', 'Seblak', 'SOP & Soto', 'Mie & Kwetiau']

interface Props {
  active: MenuVariant
  onChange: (v: MenuVariant) => void
}

export default function VariantFilterBar({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {VARIANTS.map(v => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className={[
            'rounded-full border px-3.5 py-1 text-xs font-semibold transition-all duration-150',
            active === v
              ? 'border-orange-500 bg-orange-500 text-white shadow-sm'
              : 'border-neutral-200 bg-white text-neutral-600 hover:border-orange-300 hover:text-orange-500',
          ].join(' ')}
        >
          {v}
        </button>
      ))}
    </div>
  )
}
