import { Utensils } from 'lucide-react'

interface SidebarHeaderProps {
  collapsed: boolean
}

export default function SidebarHeader({ collapsed }: SidebarHeaderProps) {
  return (
    <div
      className={[
        'flex h-14 shrink-0 items-center border-b border-[rgba(245,245,245,0.08)] px-4',
        collapsed ? 'justify-center px-0' : 'gap-3',
      ].join(' ')}
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EE761D] text-white shadow-[0_2px_8px_rgba(238,118,29,0.5)]">
        <Utensils className="size-4" />
      </div>
      {!collapsed && (
        <span className="truncate text-sm font-bold tracking-wide text-[rgba(245,245,245,0.9)]">
          Maknyus POS
        </span>
      )}
    </div>
  )
}
