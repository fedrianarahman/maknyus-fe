import { Minus, Plus, Trash2 } from 'lucide-react'
import type { CartItem } from '@/types/pos'
import { formatRupiah } from '@/lib/currency'

interface Props {
  item: CartItem
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onRemove: (id: string) => void
}

export default function CartItemRow({ item, onIncrement, onDecrement, onRemove }: Props) {
  const { menuItem, quantity } = item
  const lineTotal = menuItem.price * quantity

  return (
    <div className="flex items-start gap-2.5 rounded-sm bg-white p-2.5 shadow-sm">
      {/* thumbnail */}
      <div className="size-12 shrink-0 overflow-hidden rounded-lg bg-orange-50">
        <img
          src={menuItem.photo}
          alt={menuItem.name}
          className="h-full w-full object-cover"
          onError={e => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/icons/svg?seed=food&backgroundColor=ffedd5` }}
        />
      </div>

      {/* content */}
      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <p className="truncate text-xs font-semibold text-neutral-800">{menuItem.name}</p>
        <p className="text-[11px] text-neutral-500">{formatRupiah(menuItem.price)}</p>

        {/* qty controls */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <button
            onClick={() => onDecrement(menuItem.id)}
            className="flex size-5 items-center justify-center cursor-pointer rounded border border-neutral-200 text-neutral-500 hover:border-orange-400 hover:text-orange-500 transition-colors"
          >
            <Minus className="size-3" />
          </button>
          <span className="w-5 text-center text-xs font-bold tabular-nums text-neutral-800">
            {quantity}
          </span>
          <button
            onClick={() => onIncrement(menuItem.id)}
            className="flex size-5 items-center justify-center cursor-pointer rounded border border-neutral-200 text-neutral-500 hover:border-orange-400 hover:text-orange-500 transition-colors"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>

      {/* right: total + remove */}
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <p className="text-xs font-bold text-neutral-800 tabular-nums">{formatRupiah(lineTotal)}</p>
        <button
          onClick={() => onRemove(menuItem.id)}
          className="flex size-5 items-center justify-center cursor-pointer rounded-md text-neutral-300 hover:text-red-500 transition-colors"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
