import { Boxes, ShoppingCart, TrendingDown, Wallet } from 'lucide-react'
import { formatRupiah } from '@/lib/format'
import StatCard from '@/components/dashboard/StatCard'
import TrafficRevenueChart from '@/components/dashboard/TrafficRevenueChart'
import PopularProductsChart from '@/components/dashboard/PopularProductsChart'
import LastTransactionsTable from '@/components/dashboard/LastTransactionsTable'

const stats = [
  { title: 'Total Produk',         value: '56',                     icon: Boxes        },
  { title: 'Pendapatan Hari Ini',  value: formatRupiah(1_500_000),  icon: Wallet       },
  { title: 'Transaksi Hari Ini',   value: '30',                     icon: ShoppingCart },
  { title: 'Pengeluaran Hari Ini', value: formatRupiah(500_000),    icon: TrendingDown },
]

export default function DashboardPage() {
  return (
    <div className="min-h-full  p-5 space-y-5">

      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-[#1A1A1A]">Dashboard</h1>
        <p className="text-xs text-[#8A8A8A]">Selamat datang kembali. Berikut ringkasan hari ini.</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.title} title={s.title} value={s.value} icon={s.icon} />
        ))}
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[65fr_35fr]">
        <TrafficRevenueChart />
        <PopularProductsChart />
      </div>

      {/* Transactions */}
      <LastTransactionsTable />

    </div>
  )
}
