import { NavLink } from 'react-router'
import type { NavItem } from './sidebar-config'

interface SidebarMenuItemProps {
  item: NavItem
  collapsed: boolean
}

export default function SidebarMenuItem({ item, collapsed }: SidebarMenuItemProps) {
  const { label, path, icon: Icon } = item

  return (
    <NavLink
      to={path}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        [
          'group flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-all duration-200',
          'relative overflow-hidden',
          isActive
            ? 'bg-[#EE761D] font-bold text-white shadow-[0_4px_14px_rgba(238,118,29,0.4)]'
            : 'text-[rgba(245,245,245,0.69)] hover:bg-[rgba(255,255,255,0.18)]',
          collapsed ? 'justify-center px-0' : '',
        ]
          .filter(Boolean)
          .join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={[
              'shrink-0 transition-colors duration-200',
              collapsed ? 'size-5' : 'size-4',
              isActive ? 'text-white' : 'text-[rgba(245,245,245,0.69)]',
            ].join(' ')}
          />
          {!collapsed && (
            <span className="truncate leading-none">{label}</span>
          )}
        </>
      )}
    </NavLink>
  )
}
