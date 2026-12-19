import type { SaleTransaction, Expense, PaymentStatus } from '@/types/transactions'

// ── helpers ───────────────────────────────────────────────────────────────────

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)] }

function pad(n: number) { return String(n).padStart(2, '0') }

function isoDate(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`
}

const MENU_ITEMS = [
  { name: 'Baso Urat',          price: 20000 },
  { name: 'Baso Kecil',         price: 15000 },
  { name: 'Baso Besar',         price: 22000 },
  { name: 'Baso Gepeng',        price: 18000 },
  { name: 'Baso Isi Daging',    price: 25000 },
  { name: 'Baso Super',         price: 28000 },
  { name: 'Baso Jumbo',         price: 32000 },
  { name: 'Bakmi Ayam',         price: 18000 },
  { name: 'Bakmi Spesial',      price: 25000 },
  { name: 'Kwetiau Siram',      price: 20000 },
  { name: 'Mie Yamin',          price: 15000 },
  { name: 'Seblak Ceker',       price: 16000 },
  { name: 'Seblak Seafood',     price: 20000 },
  { name: 'Soto Betawi',        price: 22000 },
  { name: 'Sop Ayam',           price: 18000 },
  { name: 'Bakso Aci Pedas',    price: 16000 },
  { name: 'Bakso Aci Keju',     price: 17000 },
]

const TABLES      = ['A1','A2','A3','A4','B1','B2','B3','C1','C2','C3','D1','D2']
const STATUSES: PaymentStatus[] = ['Lunas','Lunas','Lunas','Pending','Batal']
const VOUCHERS    = ['HEMAT10','BAKSO5K', null, null, null]

function makeTransaction(index: number): SaleTransaction {
  const year  = 2024
  const month = Math.floor(index / 20) + 7          // jul–aug–sep
  const day   = (index % 28) + 1
  const date  = isoDate(year, Math.min(month, 9), Math.min(day, 28))

  // random 1–3 items
  const itemCount = 1 + (index % 3)
  const items = Array.from({ length: itemCount }, () => {
    const m = pick(MENU_ITEMS)
    return { name: m.name, qty: 1 + (index % 4), price: m.price }
  })

  const subtotal  = items.reduce((s, i) => s + i.qty * i.price, 0)
  const voucher   = pick(VOUCHERS)
  const discount  = voucher === 'HEMAT10' ? Math.round(subtotal * 0.1)
                  : voucher === 'BAKSO5K' ? 5000
                  : 0
  const taxBase   = subtotal - discount
  const tax       = Math.round(taxBase * 0.1)
  const total     = taxBase + tax
  const num       = String(index + 1).padStart(3, '0')

  return {
    id:       `s-${num}`,
    orderId:  `ORD-24${pad(Math.min(month, 9))}${pad(Math.min(day, 28))}-${num}`,
    date,
    status:   pick(STATUSES),
    tableNo:  pick(TABLES),
    items,
    ...(voucher ? { voucher } : {}),
    discount,
    tax,
    total,
  }
}

export const MOCK_SALES: SaleTransaction[] = Array.from({ length: 50 }, (_, i) => makeTransaction(i))

// ── Expenses ──────────────────────────────────────────────────────────────────

export const MOCK_EXPENSES: Expense[] = [
  { id: 'e-001', type: 'Belanja Bahan Baku',  amount: 350000,  date: '2024-08-01' },
  { id: 'e-002', type: 'Gas LPG',             amount: 85000,   date: '2024-08-02' },
  { id: 'e-003', type: 'Listrik & Air',       amount: 220000,  date: '2024-08-03' },
  { id: 'e-004', type: 'Gaji Pegawai',        amount: 1500000, date: '2024-08-05' },
  { id: 'e-005', type: 'Kemasan & Plastik',   amount: 60000,   date: '2024-08-06' },
  { id: 'e-006', type: 'Perawatan Peralatan', amount: 150000,  date: '2024-08-07' },
]
