import { NAV_SECTIONS } from './sidebar-config'
import SidebarHeader from './SidebarHeader'
import SidebarMenu from './SidebarMenu'

interface SidebarProps {
  collapsed: boolean
  mobileOpen: boolean
  onMobileClose: () => void
}

export default function Sidebar({ collapsed, mobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={[
          'fixed inset-y-0 left-0 z-30 flex flex-col bg-[#010101]',
          'border-r border-[rgba(245,245,245,0.08)]',
          'transition-[width] duration-300 ease-in-out',
          // Desktop: collapse/expand via width
          collapsed ? 'lg:w-20' : 'lg:w-65',
          // Mobile: slide in/out via transform
          'w-65',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        <SidebarHeader collapsed={collapsed} />
        <SidebarMenu sections={NAV_SECTIONS} collapsed={collapsed} />
      </aside>
    </>
  )
}
