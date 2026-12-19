import type { SaleTransaction } from '@/types/transactions'
import { formatRupiah } from '@/lib/format'
import ModalShell from './ModalShell'
import PaymentBadge from './PaymentBadge'

function isoToLocale(iso: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(iso))
}

interface Props {
  tx: SaleTransaction
  onClose: () => void
}

export default function OrderDetailModal({ tx, onClose }: Props) {
  const subtotal = tx.items.reduce((s, i) => s + i.qty * i.price, 0)

  return (
    <ModalShell
      title="Detail Transaksi"
      subtitle={tx.orderId}
      onClose={onClose}
      footer={
        <button
          onClick={onClose}
          className="rounded-xl border border-neutral-200 bg-white px-5 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          Tutup
        </button>
      }
    >
      {/* Meta */}
      <div className="mb-4 grid grid-cols-2 gap-x-6 gap-y-2 rounded-xl bg-neutral-50 p-4 text-xs">
        {[
          ['ID Order',   tx.orderId],
          ['Tanggal',    isoToLocale(tx.date)],
          ['No. Meja',   tx.tableNo],
          ['Status',     null],
        ].map(([label, value]) => (
          <div key={label as string}>
            <p className="text-neutral-400 uppercase tracking-wide text-[10px]">{label}</p>
            {value !== null
              ? <p className="font-semibold text-neutral-800 mt-0.5">{value}</p>
              : <div className="mt-0.5"><PaymentBadge status={tx.status} /></div>
            }
          </div>
        ))}
      </div>

      {/* Items */}
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">Item Pesanan</p>
      <div className="rounded-xl border border-neutral-100 overflow-hidden mb-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50">
              <th className="px-3 py-2.5 text-left font-semibold text-neutral-500">Item</th>
              <th className="px-3 py-2.5 text-center font-semibold text-neutral-500">Qty</th>
              <th className="px-3 py-2.5 text-right font-semibold text-neutral-500">Harga</th>
              <th className="px-3 py-2.5 text-right font-semibold text-neutral-500">Total</th>
            </tr>
          </thead>
          <tbody>
            {tx.items.map((item, i) => (
              <tr key={i} className="border-b border-neutral-50 last:border-0">
                <td className="px-3 py-2.5 font-medium text-neutral-800">{item.name}</td>
                <td className="px-3 py-2.5 text-center text-neutral-600">{item.qty}</td>
                <td className="px-3 py-2.5 text-right text-neutral-600">{formatRupiah(item.price)}</td>
                <td className="px-3 py-2.5 text-right font-semibold text-neutral-800">{formatRupiah(item.qty * item.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="flex flex-col gap-1.5 rounded-xl bg-neutral-50 p-4 text-xs">
        <div className="flex justify-between text-neutral-600"><span>Subtotal</span><span>{formatRupiah(subtotal)}</span></div>
        {tx.discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Diskon{tx.voucher ? ` (${tx.voucher})` : ''}</span>
            <span>− {formatRupiah(tx.discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-neutral-400"><span>PPN 10%</span><span>{formatRupiah(tx.tax)}</span></div>
        <div className="mt-1 border-t border-dashed border-neutral-200 pt-2 flex justify-between">
          <span className="font-bold text-neutral-800 text-sm">Total</span>
          <span className="font-extrabold text-neutral-900 text-sm">{formatRupiah(tx.total)}</span>
        </div>
      </div>
    </ModalShell>
  )
}
