import type { NavSection } from './sidebar-config'
import SidebarMenuItem from './SidebarMenuItem'

interface SidebarMenuProps {
  sections: NavSection[]
  collapsed: boolean
}

export default function SidebarMenu({ sections, collapsed }: SidebarMenuProps) {

console.log("COLLAPSE : ", collapsed);

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-2">
      {sections.map((section) => (
        <div key={section.title} className="mb-6">
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-[rgba(245,245,245,0.35)]">
              {section.title}
            </p>
          )}
          {collapsed && (
            <div className="mb-2 h-px w-full bg-[rgba(245,245,245,0.1)]" />
          )}
          <ul className="space-y-1">
            {section.items.map((item) => (
              <li key={item.path}>
                <SidebarMenuItem item={item} collapsed={collapsed} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
