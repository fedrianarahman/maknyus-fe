import { useEffect, useRef, useState } from 'react'
import { LogOut, Menu, PanelLeftClose, PanelLeftOpen, Settings } from 'lucide-react'
import { logoutRequest } from '@/features/auth/auth-api'
import { useAuthStore, type Role } from '@/features/auth/auth-store'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router'

const ROLE_LABEL: Record<Role, string> = {
  SUPERADMIN: 'Superadmin',
  OWNER: 'Owner',
  CASHIER: 'Kasir',
}

function getInitials(name?: string | null): string {
  if (!name) return '?'
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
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

  const [now, setNow] = useState(new Date())
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  const handleLogout = async () => {
    setOpen(false)
    await logoutRequest()
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="relative flex h-13 items-center justify-between px-4">

        {/* Left: sidebar controls */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden size-8"
            onClick={onToggleMobile}
            aria-label="Buka menu"
          >
            <Menu className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex size-8"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
          </Button>
        </div>

        {/* Center: live clock & date — always visible */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center leading-tight">
          <p className="text-sm font-semibold tabular-nums">{timeStr}</p>
          <p className="text-[10px] text-muted-foreground">{dateStr}</p>
        </div>

        {/* Right: name + role + avatar + dropdown */}
        <div className="relative flex items-center gap-2" ref={dropdownRef}>
          {/* Name & role — hidden on mobile */}
          <div className="hidden sm:block text-right leading-tight">
            <p className="text-xs font-medium">{user?.name}</p>
            <p className="text-[10px] text-muted-foreground">
              {user ? ROLE_LABEL[user.role] : ''}
            </p>
          </div>

          {/* Avatar button */}
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Menu pengguna"
          >
            {getInitials(user?.name)}
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 top-10 z-50 w-40 rounded-md border bg-popover text-popover-foreground shadow-md py-1">
              <button
                onClick={() => { setOpen(false); navigate('/settings') }}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-xs hover:bg-accent transition-colors"
              >
                <Settings className="size-3.5" />
                Pengaturan
              </button>
              <div className="my-1 border-t" />
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-xs text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut className="size-3.5" />
                Keluar
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  )
}

export default Header
