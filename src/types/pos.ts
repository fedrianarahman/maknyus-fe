export type MenuVariant = 'Bakso' | 'Bakso Aci' | 'Bakmi' | 'Seblak' | 'SOP & Soto' | 'Mie & Kwetiau'

export interface MenuItem {
  id: string
  name: string
  price: number
  variant: MenuVariant
  photo: string
}

export interface CartItem {
  menuItem: MenuItem
  quantity: number
}

export interface Voucher {
  code: string
  type: 'percent' | 'flat'
  value: number          // percent → 0-100, flat → nominal IDR
  label: string
}

export type CheckoutStatus = 'idle' | 'loading' | 'success' | 'failed'
