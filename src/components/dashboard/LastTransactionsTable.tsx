import { transactions } from '@/data/dashboard-data'
import { formatRupiah } from '@/lib/format'
import StatusBadge from './StatusBadge'

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

const avatarColors = [
  'bg-orange-100 text-orange-600',
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-purple-100 text-purple-600',
  'bg-pink-100 text-pink-600',
  'bg-teal-100 text-teal-600',
]

export default function LastTransactionsTable() {
  return (
    <div className="rounded-md bg-white shadow-[6px_6px_14px_rgba(0,0,0,0.06),-4px_-4px_10px_rgba(255,255,255,0.9)]">
      <div className="px-5 py-4 border-b border-[#EEEEEE]">
        <h2 className="text-sm font-semibold text-[#1A1A1A]">Transaksi Terakhir</h2>
        <p className="text-xs text-[#8A8A8A]">10 transaksi terbaru</p>
      </div>

      {/* Scrollable on mobile */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-xs">
          <thead>
            <tr className="border-b border-[#EEEEEE]">
              {['No', 'Customer', 'Produk', 'Qty', 'Harga', 'Total', 'Status', 'Tanggal'].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left font-semibold text-[#8A8A8A] uppercase tracking-wide whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, idx) => (
              <tr
                key={tx.id}
                className={`border-b border-[#EEEEEE] transition-colors hover:bg-orange-50/40 ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'
                }`}
              >
                <td className="px-5 py-3 text-[#8A8A8A]">{tx.id}</td>

                {/* Customer with avatar */}
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        avatarColors[idx % avatarColors.length]
                      }`}
                    >
                      {getInitials(tx.customer)}
                    </span>
                    <span className="font-medium text-[#1A1A1A] whitespace-nowrap">{tx.customer}</span>
                  </div>
                </td>

                <td className="px-5 py-3 text-[#1A1A1A] whitespace-nowrap">{tx.product}</td>
                <td className="px-5 py-3 text-[#1A1A1A]">{tx.quantity}</td>
                <td className="px-5 py-3 text-[#1A1A1A] whitespace-nowrap">{formatRupiah(tx.price)}</td>
                <td className="px-5 py-3 font-semibold text-[#1A1A1A] whitespace-nowrap">
                  {formatRupiah(tx.totalPrice)}
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={tx.status} />
                </td>
                <td className="px-5 py-3 text-[#8A8A8A] whitespace-nowrap">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
