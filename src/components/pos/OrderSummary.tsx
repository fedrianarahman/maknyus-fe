import { formatRupiah } from '@/lib/currency'

interface Props {
  subtotal: number
  discount: number
  tax: number
  total: number
}

function Row({ label, value, muted, bold }: { label: string; value: string; muted?: boolean; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-xs ${muted ? 'text-neutral-400' : 'text-neutral-600'}`}>{label}</span>
      <span className={`tabular-nums text-xs ${bold ? 'font-bold text-neutral-900' : muted ? 'text-neutral-400' : 'text-neutral-700'}`}>
        {value}
      </span>
    </div>
  )
}

export default function OrderSummary({ subtotal, discount, tax, total }: Props) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-3">
      <Row label="Subtotal"  value={formatRupiah(subtotal)} />
      {discount > 0 && (
        <Row label="Diskon" value={`- ${formatRupiah(discount)}`} muted />
      )}
      <Row label="PPN 10%"   value={formatRupiah(tax)} muted />
      <div className="my-0.5 border-t border-dashed border-neutral-200" />
      <Row label="Total"     value={formatRupiah(total)} bold />
    </div>
  )
}
