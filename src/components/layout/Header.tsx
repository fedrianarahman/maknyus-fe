import { LogOut, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { logoutRequest } from '@/features/auth/auth-api'
import { useAuthStore, type Role } from '@/features/auth/auth-store'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router'

const ROLE_LABEL: Record<Role, string> = {
  SUPERADMIN: 'Superadmin',
  OWNER: 'Owner',
  CASHIER: 'Kasir',
}

interface HeaderProps {
  collapsed: boolean
  onToggleCollapse: () => void
  onToggleMobile: () => void
}

const Header = ({ collapsed, onToggleCollapse, onToggleMobile }: HeaderProps) => {
  const user = useAuthStore((s) => s.user)
  const clear = useAuthStore((s) => s.clear)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logoutRequest()
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="flex h-14 items-center justify-between px-4">
        {/* Left: sidebar controls */}
        <div className="flex items-center gap-2">
          {/* Mobile hamburger – visible only on mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onToggleMobile}
            aria-label="Buka menu"
          >
            <Menu className="size-5" />
          </Button>

          {/* Desktop collapse toggle – hidden on mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="size-5" />
            ) : (
              <PanelLeftClose className="size-5" />
            )}
          </Button>
        </div>

        {/* Right: user info + logout */}
        <div className="flex items-center gap-3">
          <div className="text-right text-sm leading-tight">
            <p className="font-medium">{user?.name}</p>
            <p className="text-xs text-muted-foreground">
              {user ? ROLE_LABEL[user.role] : ''}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="size-4" />
            Keluar
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Header
