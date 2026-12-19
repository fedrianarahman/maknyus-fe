export interface RevenueDataPoint {
  month: string
  orders: number
  revenue: number
}

export interface PopularProduct {
  name: string
  value: number
  color: string
}

export interface Transaction {
  id: number
  customer: string
  product: string
  quantity: number
  price: number
  totalPrice: number
  status: 'Done' | 'Process' | 'Cancelled'
  date: string
}
