import type { RevenueDataPoint, PopularProduct, Transaction } from '@/types/dashboard'

export const revenueData: RevenueDataPoint[] = [
  { month: 'Jan', orders: 35, revenue: 3_500_000 },
  { month: 'Feb', orders: 20, revenue: 2_000_000 },
  { month: 'Mar', orders: 45, revenue: 4_500_000 },
  { month: 'Apr', orders: 50, revenue: 5_000_000 },
  { month: 'May', orders: 65, revenue: 6_500_000 },
  { month: 'Jun', orders: 55, revenue: 5_500_000 },
  { month: 'Jul', orders: 80, revenue: 8_000_000 },
  { month: 'Aug', orders: 60, revenue: 6_000_000 },
  { month: 'Sep', orders: 45, revenue: 4_500_000 },
  { month: 'Oct', orders: 55, revenue: 5_500_000 },
  { month: 'Nov', orders: 30, revenue: 3_000_000 },
  { month: 'Dec', orders: 15, revenue: 1_500_000 },
]

export const popularProducts: PopularProduct[] = [
  { name: 'Nasi Goreng Spesial', value: 45, color: '#F4B400' },
  { name: 'Ayam Bakar Madu',     value: 25, color: '#20C4B8' },
  { name: 'Mie Goreng Jumbo',    value: 30, color: '#2563EB' },
]

export const transactions: Transaction[] = [
  { id: 1,  customer: 'Muhammad Farhan',   product: 'Nasi Goreng Spesial', quantity: 4,  price: 25_000,  totalPrice: 100_000, status: 'Done',      date: '1 Agustus 2024'   },
  { id: 2,  customer: 'Dimas Maulana',     product: 'Ayam Bakar Madu',     quantity: 2,  price: 35_000,  totalPrice: 70_000,  status: 'Process',   date: '30 Juli 2024'     },
  { id: 3,  customer: 'Muhammad Fadly',    product: 'Mie Goreng Jumbo',    quantity: 10, price: 20_000,  totalPrice: 200_000, status: 'Done',      date: '28 Juli 2024'     },
  { id: 4,  customer: 'Andi Firmansyah',   product: 'Nasi Goreng Spesial', quantity: 9,  price: 25_000,  totalPrice: 225_000, status: 'Cancelled', date: '20 Juli 2024'     },
  { id: 5,  customer: 'Siti Rahayu',       product: 'Ayam Bakar Madu',     quantity: 3,  price: 35_000,  totalPrice: 105_000, status: 'Done',      date: '18 Juli 2024'     },
  { id: 6,  customer: 'Budi Santoso',      product: 'Mie Goreng Jumbo',    quantity: 5,  price: 20_000,  totalPrice: 100_000, status: 'Process',   date: '15 Juli 2024'     },
  { id: 7,  customer: 'Rizky Pratama',     product: 'Nasi Goreng Spesial', quantity: 2,  price: 25_000,  totalPrice: 50_000,  status: 'Done',      date: '12 Juli 2024'     },
  { id: 8,  customer: 'Dewi Anggraini',    product: 'Ayam Bakar Madu',     quantity: 6,  price: 35_000,  totalPrice: 210_000, status: 'Cancelled', date: '10 Juli 2024'     },
  { id: 9,  customer: 'Hendra Wijaya',     product: 'Mie Goreng Jumbo',    quantity: 1,  price: 20_000,  totalPrice: 20_000,  status: 'Done',      date: '8 Juli 2024'      },
  { id: 10, customer: 'Nurul Hidayah',     product: 'Nasi Goreng Spesial', quantity: 7,  price: 25_000,  totalPrice: 175_000, status: 'Process',   date: '5 Juli 2024'      },
]
