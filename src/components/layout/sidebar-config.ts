import { LayoutDashboard, ShoppingCart, Package, Store, type LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Main Menu',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { label: 'Transaksi', path: '/transaksi', icon: ShoppingCart },
      { label: 'Product', path: '/product', icon: Package },
    ],
  },
  {
    title: 'Second Menu',
    items: [
      { label: 'Kasir', path: '/kasir', icon: Store },
    ],
  },
]
