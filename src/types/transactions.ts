// ── Sales ─────────────────────────────────────────────────────────────────────

export type PaymentStatus = 'Lunas' | 'Pending' | 'Batal'

export interface SaleOrderItem {
  name: string
  qty: number
  price: number
}

export interface SaleTransaction {
  id: string            // internal uuid
  orderId: string       // displayed "ID Order"
  date: string          // ISO date string
  status: PaymentStatus
  tableNo: string
  items: SaleOrderItem[]
  voucher?: string
  discount: number      // IDR nominal
  tax: number           // IDR nominal
  total: number         // IDR nominal
}

// ── Expenses ──────────────────────────────────────────────────────────────────

export interface Expense {
  id: string
  type: string          // jenis pengeluaran
  amount: number        // IDR nominal
  date?: string          // ISO date string
}
