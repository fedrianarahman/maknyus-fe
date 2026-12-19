import { ShoppingCart } from 'lucide-react'
import type { CartItem } from '@/types/pos'
import CartItemRow from './CartItemRow'

interface Props {
  items: CartItem[]
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onRemove: (id: string) => void
}

export default function CartItemList({ items, onIncrement, onDecrement, onRemove }: Props) {
  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-neutral-400">
        <ShoppingCart className="size-9 opacity-25" />
        <p className="text-xs">Belum ada item di keranjang.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map(item => (
        <CartItemRow
          key={item.menuItem.id}
          item={item}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}
