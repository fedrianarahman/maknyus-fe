import { ShoppingCart } from 'lucide-react'
import type { MenuItem } from '@/types/pos'
import { formatRupiah } from '@/lib/currency'

interface Props { item: MenuItem; onAdd: (item: MenuItem) => void }

export default function MenuProductCard({ item, onAdd }: Props) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-neutral-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* photo */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-orange-50">
        <img
          src={item.photo}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={e => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/icons/svg?seed=food&backgroundColor=ffedd5` }}
        />
      </div>

      {/* info */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <p className="line-clamp-2 text-xs font-semibold leading-snug text-neutral-800">{item.name}</p>
        <p className="text-xs font-bold text-orange-600">{formatRupiah(item.price)}</p>

        <button
          onClick={() => onAdd(item)}
          className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-lg bg-orange-500 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange-600 active:scale-95"
        >
          <ShoppingCart className="size-3.5" />
          Tambah
        </button>
      </div>
    </div>
  )
}
