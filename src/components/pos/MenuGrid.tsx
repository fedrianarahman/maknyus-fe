import { UtensilsCrossed } from 'lucide-react'
import type { MenuItem } from '@/types/pos'
import MenuProductCard from './MenuProductCard'

interface Props {
  items: MenuItem[]
  onAdd: (item: MenuItem) => void
}

export default function MenuGrid({ items, onAdd }: Props) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-neutral-400">
        <UtensilsCrossed className="size-10 opacity-30" />
        <p className="text-sm">Menu tidak ditemukan.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map(item => (
        <MenuProductCard key={item.id} item={item} onAdd={onAdd} />
      ))}
    </div>
  )
}
