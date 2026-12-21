import type { Expense } from '@/types/transactions'
import { formatRupiah } from '@/lib/format'

function isoToShort(iso: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(iso))
}

const TH = ({ children, right }: { children: React.ReactNode; right?: boolean }) => (
  <th className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-neutral-400 ${right ? 'text-right' : 'text-left'}`}>
    {children}
  </th>
)

export default function ExpensesTable({ rows }: { rows: Expense[] }) {
  if (rows.length === 0) {
    return <p className="py-10 text-center text-sm text-neutral-400">Belum ada data pengeluaran.</p>
  }

  return (
    <div className="overflow-x-auto rounded border border-neutral-100 bg-white shadow-sm">
      <table className="w-full min-w-[480px] text-sm">
        <thead className="bg-neutral-50 border-b border-neutral-100">
          <tr>
            <TH>No</TH>
            <TH>Jenis Pengeluaran</TH>
            <TH right>Jumlah</TH>
            <TH>Tanggal</TH>
          </tr>
        </thead>
        <tbody>
          {rows.map((e, i) => (
            <tr key={e.id} className="border-b border-neutral-50 last:border-0 hover:bg-orange-50/30 transition-colors">
              <td className="px-4 py-3 text-neutral-400 tabular-nums">{i + 1}</td>
              <td className="px-4 py-3 font-medium text-neutral-800">{e.type}</td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-neutral-800">{formatRupiah(e.amount)}</td>
              <td className="px-4 py-3 text-neutral-600">{e.date ? isoToShort(e.date) : '-'}</td>
            </tr>
          ))}
        </tbody>
        {/* total row */}
        <tfoot>
          <tr className="border-t border-neutral-200 bg-neutral-50">
            <td colSpan={2} className="px-4 py-3 text-xs font-bold text-neutral-500 uppercase tracking-wide">Total</td>
            <td className="px-4 py-3 text-right font-extrabold text-neutral-900 tabular-nums">
              {formatRupiah(rows.reduce((s, e) => s + e.amount, 0))}
            </td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
