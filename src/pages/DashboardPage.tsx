import { Receipt, TrendingDown, TrendingUp, Wallet, type LucideIcon } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/features/auth/auth-store'
import { formatDate, formatRupiah } from '@/lib/format'

// SEMENTARA: angka contoh. Nanti diganti data dari API (TanStack Query).
const SAMPLE = { income: 2_450_000, expense: 850_000, transactions: 112 }

interface StatCardProps {
  title: string
  value: string
  hint: string
  icon: LucideIcon
}

function StatCard({ title, value, hint, icon: Icon }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardDescription>{title}</CardDescription>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Halo, {user?.name}. Ringkasan hari ini, {formatDate()}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Pendapatan hari ini"
          value={formatRupiah(SAMPLE.income)}
          hint="Dari transaksi selesai"
          icon={Wallet}
        />
        <StatCard
          title="Pengeluaran hari ini"
          value={formatRupiah(SAMPLE.expense)}
          hint="Belanja bahan, gas, dan lainnya"
          icon={TrendingDown}
        />
        <StatCard
          title="Laba kotor"
          value={formatRupiah(SAMPLE.income - SAMPLE.expense)}
          hint="Pendapatan dikurangi pengeluaran"
          icon={TrendingUp}
        />
        <StatCard
          title="Jumlah transaksi"
          value={String(SAMPLE.transactions)}
          hint="Transaksi selesai hari ini"
          icon={Receipt}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pendapatan per jam</CardTitle>
            <CardDescription>Grafik akan ditambahkan setelah data transaksi tersedia.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Area grafik
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Menu terlaris</CardTitle>
            <CardDescription>Akan terisi dari data penjualan.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Belum ada data
            </div>
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">Angka di atas adalah data contoh.</p>
    </div>
  )
}
