import type { SaleTransaction, Expense } from '@/types/transactions'

export const MOCK_SALES: SaleTransaction[] = [
  {
    id: 's-001', orderId: 'ORD-240801', date: '2024-08-01', status: 'Lunas',   tableNo: 'A1',
    items: [
      { name: 'Baso Urat',       qty: 2, price: 20000 },
      { name: 'Bakmi Ayam',      qty: 1, price: 18000 },
    ],
    discount: 0,   tax: 5800,  total: 63800,
  },
  {
    id: 's-002', orderId: 'ORD-240802', date: '2024-08-02', status: 'Lunas',   tableNo: 'B3',
    items: [
      { name: 'Baso Besar',      qty: 3, price: 22000 },
      { name: 'Seblak Ceker',    qty: 2, price: 16000 },
    ],
    voucher: 'HEMAT10', discount: 9800, tax: 8820, total: 96020,
  },
  {
    id: 's-003', orderId: 'ORD-240803', date: '2024-08-03', status: 'Pending', tableNo: 'C2',
    items: [
      { name: 'Soto Betawi',     qty: 2, price: 22000 },
    ],
    discount: 0,   tax: 4400,  total: 48400,
  },
  {
    id: 's-004', orderId: 'ORD-240804', date: '2024-08-04', status: 'Batal',   tableNo: 'A4',
    items: [
      { name: 'Mie Yamin',       qty: 1, price: 15000 },
      { name: 'Kwetiau Siram',   qty: 1, price: 20000 },
    ],
    discount: 5000, tax: 3000, total: 33000,
  },
  {
    id: 's-005', orderId: 'ORD-240805', date: '2024-08-05', status: 'Lunas',   tableNo: 'D1',
    items: [
      { name: 'Bakso Aci Pedas', qty: 4, price: 16000 },
    ],
    discount: 0,   tax: 6400,  total: 70400,
  },
  {
    id: 's-006', orderId: 'ORD-240806', date: '2024-08-06', status: 'Lunas',   tableNo: 'B2',
    items: [
      { name: 'Baso Super',      qty: 2, price: 28000 },
      { name: 'Baso Gepeng',     qty: 2, price: 18000 },
    ],
    voucher: 'BAKSO5K', discount: 5000, tax: 9200, total: 101200,
  },
  {
    id: 's-007', orderId: 'ORD-240807', date: '2024-08-07', status: 'Pending', tableNo: 'C3',
    items: [
      { name: 'Sop Ayam',        qty: 3, price: 18000 },
    ],
    discount: 0, tax: 5400, total: 59400,
  },
  {
    id: 's-008', orderId: 'ORD-240808', date: '2024-08-08', status: 'Lunas',   tableNo: 'A2',
    items: [
      { name: 'Baso Jumbo',      qty: 1, price: 32000 },
      { name: 'Bakmi Spesial',   qty: 2, price: 25000 },
    ],
    discount: 0, tax: 8200, total: 90200,
  },
]

export const MOCK_EXPENSES: Expense[] = [
  { id: 'e-001', type: 'Belanja Bahan Baku',  amount: 350000, date: '2024-08-01' },
  { id: 'e-002', type: 'Gas LPG',             amount: 85000,  date: '2024-08-02' },
  { id: 'e-003', type: 'Listrik & Air',       amount: 220000, date: '2024-08-03' },
  { id: 'e-004', type: 'Gaji Pegawai',        amount: 1500000, date: '2024-08-05' },
  { id: 'e-005', type: 'Kemasan & Plastik',   amount: 60000,  date: '2024-08-06' },
  { id: 'e-006', type: 'Perawatan Peralatan', amount: 150000, date: '2024-08-07' },
]
