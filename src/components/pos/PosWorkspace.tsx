import { useMemo, useState } from 'react'
import type { MenuVariant } from '@/types/pos'
import { MOCK_MENU } from '@/data/mockMenu'
import { usePosCart } from '@/hooks/usePosCart'
import MenuHeaderBar from './MenuHeaderBar'
import VariantFilterBar from './VariantFilterBar'
import MenuGrid from './MenuGrid'
import CartSidebar from './CartSidebar'

const PAGE_SIZE = 10

export default function PosWorkspace() {
  const [variant, setVariant] = useState<MenuVariant>('Bakso')
  const [search, setSearch]   = useState('')
  const [page, setPage]       = useState(1)

  const cart = usePosCart()

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return MOCK_MENU.filter(
      m => m.variant === variant && (!q || m.name.toLowerCase().includes(q))
    )
  }, [variant, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage   = Math.min(page, totalPages)
  const pageItems  = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function handleVariantChange(v: MenuVariant) {
    setVariant(v); setSearch(''); setPage(1)
  }
  function handleSearchChange(v: string) {
    setSearch(v); setPage(1)
  }

  return (
    // h-screen + overflow-hidden → workspace jadi scroll container sendiri,
    // window tidak ikut scroll sehingga CartSidebar bisa tetap diam.
    <div className="flex h-screen overflow-hidden ">

      {/* ── Left: catalog — scroll di sini ──────────────────────────── */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">

        {/* sticky header dalam konteks left panel */}
        <div className="shrink-0 border-b border-neutral-100  px-5 pb-3 pt-4">
          <MenuHeaderBar
            search={search}
            onSearchChange={handleSearchChange}
            page={safePage}
            totalPages={totalPages}
            onPrev={() => setPage(p => Math.max(1, p - 1))}
            onNext={() => setPage(p => Math.min(totalPages, p + 1))}
          />
          <div className="mt-3">
            <VariantFilterBar active={variant} onChange={handleVariantChange} />
          </div>
        </div>

        {/* scrollable grid — hanya area ini yang scroll */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <MenuGrid items={pageItems} onAdd={cart.addItem} />
        </div>
      </div>

      {/* ── Right: cart sidebar — tidak pernah scroll bersama katalog ── */}
      <CartSidebar
        items={cart.items}
        totalItems={cart.totalItems}
        voucher={cart.voucher}
        voucherInput={cart.voucherInput}
        voucherError={cart.voucherError}
        onVoucherInputChange={cart.setVoucherInput}
        onApplyVoucher={cart.applyVoucher}
        onRemoveVoucher={cart.removeVoucher}
        subtotal={cart.subtotal}
        discount={cart.discount}
        tax={cart.tax}
        total={cart.total}
        status={cart.status}
        orderNumber={cart.orderNumber}
        onIncrement={cart.increment}
        onDecrement={cart.decrement}
        onRemove={cart.removeItem}
        onCheckout={cart.checkout}
        onReset={cart.resetCart}
        onRetry={cart.retryCheckout}
      />
    </div>
  )
}
