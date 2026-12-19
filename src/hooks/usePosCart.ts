import { useState, useMemo } from 'react'
import type { MenuItem, CartItem, Voucher, CheckoutStatus } from '@/types/pos'
import { VOUCHERS } from '@/data/mockMenu'

const TAX_RATE = 0.1

export function usePosCart() {
  const [items, setItems]               = useState<CartItem[]>([])
  const [voucher, setVoucher]           = useState<Voucher | null>(null)
  const [voucherInput, setVoucherInput] = useState('')
  const [voucherError, setVoucherError] = useState('')
  const [status, setStatus]             = useState<CheckoutStatus>('idle')
  const [orderNumber, setOrderNumber]   = useState('')

  // ── cart mutations ──────────────────────────────────────────────────────

  function addItem(menu: MenuItem) {
    setItems(prev => {
      const idx = prev.findIndex(c => c.menuItem.id === menu.id)
      if (idx !== -1) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 }
        return copy
      }
      return [...prev, { menuItem: menu, quantity: 1 }]
    })
  }

  function increment(id: string) {
    setItems(prev => prev.map(c => c.menuItem.id === id ? { ...c, quantity: c.quantity + 1 } : c))
  }

  function decrement(id: string) {
    setItems(prev =>
      prev
        .map(c => c.menuItem.id === id ? { ...c, quantity: c.quantity - 1 } : c)
        .filter(c => c.quantity > 0)
    )
  }

  function removeItem(id: string) {
    setItems(prev => prev.filter(c => c.menuItem.id !== id))
  }

  // ── voucher ─────────────────────────────────────────────────────────────

  function applyVoucher() {
    const code = voucherInput.trim().toUpperCase()
    if (code === 'FAIL') {
      // special test trigger — keep input as FAIL so checkout will fail
      setVoucherError('')
      return
    }
    const found = VOUCHERS.find(v => v.code === code)
    if (!found) {
      setVoucherError('Kode voucher tidak valid.')
      return
    }
    setVoucher(found)
    setVoucherError('')
  }

  function removeVoucher() {
    setVoucher(null)
    setVoucherInput('')
    setVoucherError('')
  }

  // ── totals ───────────────────────────────────────────────────────────────

  const subtotal = useMemo(() =>
    items.reduce((sum, c) => sum + c.menuItem.price * c.quantity, 0), [items])

  const discount = useMemo(() => {
    if (!voucher) return 0
    return voucher.type === 'percent'
      ? Math.round(subtotal * voucher.value / 100)
      : voucher.value
  }, [voucher, subtotal])

  const taxBase = subtotal - discount
  const tax     = Math.round(taxBase * TAX_RATE)
  const total   = taxBase + tax

  // ── checkout ─────────────────────────────────────────────────────────────

  async function checkout() {
    if (items.length === 0) return
    setStatus('loading')

    const shouldFail = voucherInput.trim().toUpperCase() === 'FAIL'

    await new Promise(r => setTimeout(r, 1400))

    if (shouldFail) {
      setStatus('failed')
    } else {
      const num = 'ORD-' + Date.now().toString().slice(-6)
      setOrderNumber(num)
      setStatus('success')
    }
  }

  function resetCart() {
    setItems([])
    setVoucher(null)
    setVoucherInput('')
    setVoucherError('')
    setStatus('idle')
    setOrderNumber('')
  }

  function retryCheckout() {
    setStatus('idle')
  }

  return {
    items, addItem, increment, decrement, removeItem,
    voucher, voucherInput, setVoucherInput, voucherError, applyVoucher, removeVoucher,
    subtotal, discount, tax, total,
    status, orderNumber,
    checkout, resetCart, retryCheckout,
    totalItems: items.reduce((s, c) => s + c.quantity, 0),
  }
}
