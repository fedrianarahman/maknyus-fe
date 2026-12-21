import { Tag, X } from 'lucide-react'
import type { Voucher } from '@/types/pos'

interface Props {
  input: string
  voucher: Voucher | null
  error: string
  onInputChange: (v: string) => void
  onApply: () => void
  onRemove: () => void
}

export default function VoucherForm({ input, voucher, error, onInputChange, onApply, onRemove }: Props) {
  if (voucher) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-3 py-2">
        <div className="flex items-center gap-2">
          <Tag className="size-3.5 text-green-600" />
          <div>
            <p className="text-xs font-bold text-green-700">{voucher.code}</p>
            <p className="text-[10px] text-green-600">{voucher.label}</p>
          </div>
        </div>
        <button onClick={onRemove} className="text-green-500 hover:text-green-700 transition-colors">
          <X className="size-3.5" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-1.5">
        <input
          value={input}
          onChange={e => onInputChange(e.target.value.toUpperCase())}
          onKeyDown={e => e.key === 'Enter' && onApply()}
          placeholder="Kode voucher..."
          className="h-8 flex-1 rounded-md border border-neutral-200 bg-white px-2.5 text-xs outline-none placeholder:text-neutral-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-colors"
        />
        <button
          onClick={onApply}
          disabled={!input.trim()}
          className="rounded-md cursor-pointer bg-neutral-800 px-3 text-xs font-semibold text-white hover:bg-neutral-700 disabled:opacity-40 transition-colors"
        >
          Pakai
        </button>
      </div>
      {error && <p className="text-[11px] text-red-500">{error}</p>}
      <p className="text-[10px] text-neutral-400">Coba: HEMAT10 · BAKSO5K · FAIL</p>
    </div>
  )
}
