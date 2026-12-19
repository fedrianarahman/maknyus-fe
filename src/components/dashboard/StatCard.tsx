import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
}

export default function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <div
      className="
        relative overflow-hidden rounded-md cursor-pointer bg-white px-5 py-4
        transition-all duration-300 hover:-translate-y-0.5
        shadow-[6px_6px_14px_rgba(0,0,0,0.05),-4px_-4px_10px_rgba(255,255,255,0.9)]
        hover:shadow-[8px_8px_18px_rgba(0,0,0,0.1),-4px_-4px_12px_rgba(255,255,255,0.95)]
      "
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium text-[#8A8A8A] uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-bold text-[#1A1A1A] leading-tight">{value}</p>
        </div>
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-orange-50">
          <Icon className="size-5 text-[#EE761D]" />
        </div>
      </div>
    </div>
  )
}
