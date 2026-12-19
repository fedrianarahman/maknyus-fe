import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { revenueData } from '@/data/dashboard-data'
import { formatRupiah } from '@/lib/format'

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-[#EEEEEE] bg-white px-4 py-3 shadow-lg text-xs">
      <p className="mb-2 font-semibold text-[#1A1A1A]">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="leading-5">
          {p.name === 'orders' ? 'Transaksi' : 'Pendapatan'}:{' '}
          <span className="font-medium">
            {p.name === 'revenue' ? formatRupiah(p.value) : p.value}
          </span>
        </p>
      ))}
    </div>
  )
}

function formatRevenueTick(value: number) {
  if (value >= 1_000_000) return `${value / 1_000_000}jt`
  if (value >= 1_000) return `${value / 1_000}rb`
  return String(value)
}

export default function TrafficRevenueChart() {
  return (
    <div className="rounded-md bg-white p-5 shadow-[6px_6px_14px_rgba(0,0,0,0.05),-4px_-4px_10px_rgba(255,255,255,0.9)]">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[#1A1A1A]">Traffic Revenue</h2>
        <p className="text-xs text-[#8A8A8A]">Statistik pembelian dan pendapatan selama 12 bulan terakhir</p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={revenueData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#8A8A8A' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            orientation="left"
            tick={{ fontSize: 11, fill: '#8A8A8A' }}
            axisLine={false}
            tickLine={false}
            width={30}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tickFormatter={formatRevenueTick}
            tick={{ fontSize: 11, fill: '#8A8A8A' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, paddingTop: 12 }}
            formatter={(value) => (value === 'orders' ? 'Transaksi' : 'Pendapatan')}
          />
          <Bar
            yAxisId="left"
            dataKey="orders"
            fill="#16A34A"
            radius={[4, 4, 0, 0]}
            maxBarSize={28}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="revenue"
            stroke="#EE761D"
            strokeWidth={2}
            dot={{ fill: '#EE761D', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
