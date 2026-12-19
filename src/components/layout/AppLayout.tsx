import { useState } from 'react'
import { Outlet } from 'react-router'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main area shifts right to make room for the sidebar */}
      <div
        className={[
          'flex flex-1 flex-col min-w-0',
          'transition-[margin-left] duration-300 ease-in-out',
          // On desktop, offset by sidebar width
          collapsed ? 'lg:ml-20' : 'lg:ml-65',
          // On mobile there is no persistent sidebar, so no margin
          'ml-0',
        ].join(' ')}
      >
        <Header
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          onToggleMobile={() => setMobileOpen((o) => !o)}
        />
        <main className="flex-1 p-4 md:p-6 bg-[#F8F9FB]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
