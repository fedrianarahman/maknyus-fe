import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { popularProducts } from '@/data/dashboard-data'

const total = popularProducts.reduce((sum, p) => sum + p.value, 0)

function CustomTooltip({ active, payload }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: { color: string } }>
}) {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div className="rounded-xl border border-[#EEEEEE] bg-white px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-[#1A1A1A]">{item.name}</p>
      <p className="text-[#8A8A8A]">Terjual: <span className="font-medium text-[#1A1A1A]">{item.value}</span></p>
    </div>
  )
}

function CenterLabel() {
  return (
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
      <tspan x="50%" dy="-6" fontSize={22} fontWeight={700} fill="#1A1A1A">{total}</tspan>
      <tspan x="50%" dy={20} fontSize={11} fill="#8A8A8A">Items</tspan>
    </text>
  )
}

export default function PopularProductsChart() {
  return (
    <div className="rounded-md bg-white p-5 shadow-[6px_6px_14px_rgba(0,0,0,0.05),-4px_-4px_10px_rgba(255,255,255,0.9)]">
      <div className="mb-2">
        <h2 className="text-sm font-semibold text-[#1A1A1A]">Most Popular Products</h2>
        <p className="text-xs text-[#8A8A8A]">Produk dengan jumlah penjualan tertinggi</p>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={popularProducts}
            cx="50%"
            cy="45%"
            innerRadius="52%"
            outerRadius="72%"
            dataKey="value"
            strokeWidth={0}
          >
            {popularProducts.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11 }}
          />
          <CenterLabel />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
