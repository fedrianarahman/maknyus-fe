import type { SaleTransaction } from '@/types/transactions'
import PaymentBadge from './PaymentBadge'
import SalesRowActions from './SalesRowActions'

function isoToShort(iso: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(iso))
}

interface Props {
  rows: SaleTransaction[]
  onView:  (tx: SaleTransaction) => void
  onEdit:  (tx: SaleTransaction) => void
  onPrint: (tx: SaleTransaction) => void
  onSave:  (id: string, status: PaymentStatus, tableNo: string) => void
}

const TH = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <th className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-neutral-400 ${right ? 'text-right' : 'text-left'}`}>
    {children}
  </th>
)

export default function SalesTable({ rows, onView, onEdit, onPrint }: Props) {
  if (rows.length === 0) {
    return <p className="py-10 text-center text-sm text-neutral-400">Tidak ada data transaksi.</p>
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-neutral-100 bg-white shadow-sm">
      <table className="w-full min-w-[640px] text-sm">
        <thead className="bg-neutral-50 border-b border-neutral-100">
          <tr>
            <TH>No</TH>
            <TH>ID Order</TH>
            <TH>Tgl Transaksi</TH>
            <TH>Status Payment</TH>
            <TH>No Meja</TH>
            <TH right>Action</TH>
          </tr>
        </thead>
        <tbody>
          {rows.map((tx, i) => (
            <tr key={tx.id} className="border-b border-neutral-50 last:border-0 hover:bg-orange-50/30 transition-colors">
              <td className="px-4 py-3 text-neutral-400 font-medium tabular-nums">{i + 1}</td>
              <td className="px-4 py-3 font-mono text-xs font-semibold text-neutral-700">{tx.orderId}</td>
              <td className="px-4 py-3 text-neutral-600">{isoToShort(tx.date)}</td>
              <td className="px-4 py-3"><PaymentBadge status={tx.status} /></td>
              <td className="px-4 py-3 text-neutral-700 font-medium">{tx.tableNo}</td>
              <td className="px-4 py-3 text-right">
                <SalesRowActions
                  tx={tx}
                  onView={() => onView(tx)}
                  onEdit={() => onEdit(tx)}
                  onPrint={() => onPrint(tx)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
