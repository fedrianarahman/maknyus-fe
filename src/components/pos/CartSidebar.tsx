import { ShoppingCart, Loader2 } from 'lucide-react'
import type { CartItem, Voucher, CheckoutStatus } from '@/types/pos'
import CartItemList from './CartItemList'
import VoucherForm from './VoucherForm'
import OrderSummary from './OrderSummary'
import { OrderSuccessView, OrderFailedView } from './OrderStatusView'

interface Props {
  items: CartItem[]
  totalItems: number
  voucher: Voucher | null
  voucherInput: string
  voucherError: string
  onVoucherInputChange: (v: string) => void
  onApplyVoucher: () => void
  onRemoveVoucher: () => void
  subtotal: number
  discount: number
  tax: number
  total: number
  status: CheckoutStatus
  orderNumber: string
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onRemove: (id: string) => void
  onCheckout: () => void
  onReset: () => void
  onRetry: () => void
}

// Sidebar mengambil tinggi penuh dari flex parent (h-screen di PosWorkspace).
// Tidak butuh sticky — parent sudah overflow-hidden sehingga sidebar tidak ikut scroll.
const ASIDE_CLS =
  'flex h-full w-[320px] shrink-0 flex-col border-l border-neutral-200 bg-neutral-50 xl:w-[360px]'

export default function CartSidebar(props: Props) {
  const {
    items, totalItems, voucher, voucherInput, voucherError,
    onVoucherInputChange, onApplyVoucher, onRemoveVoucher,
    subtotal, discount, tax, total,
    status, orderNumber,
    onIncrement, onDecrement, onRemove,
    onCheckout, onReset, onRetry,
  } = props

  // ── Success ──────────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <aside className={ASIDE_CLS}>
        <CartHeader totalItems={totalItems} />
        <div className="flex-1 overflow-y-auto">
          <OrderSuccessView orderNumber={orderNumber} total={total} onReset={onReset} />
        </div>
      </aside>
    )
  }

  // ── Failed ───────────────────────────────────────────────────────────────
  if (status === 'failed') {
    return (
      <aside className={ASIDE_CLS}>
        <CartHeader totalItems={totalItems} />
        <div className="flex-1 overflow-y-auto">
          <OrderFailedView onRetry={onRetry} onBack={onRetry} />
        </div>
      </aside>
    )
  }

  // ── Idle / Loading ────────────────────────────────────────────────────────
  return (
    <aside className={ASIDE_CLS}>
      {/* header */}
      <CartHeader totalItems={totalItems} />

      {/* cart list — satu-satunya area yang scroll di dalam sidebar */}
      <div className="flex-1 overflow-y-auto px-3 py-3 ">
        <CartItemList
          items={items}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onRemove={onRemove}
        />
      </div>

      {/* bottom panel — selalu terlihat, tidak perlu scroll untuk menekan tombol */}
      <div className="shrink-0 flex flex-col gap-3 border-t border-neutral-200 bg-neutral-50 px-3 py-3">
        <VoucherForm
          input={voucherInput}
          voucher={voucher}
          error={voucherError}
          onInputChange={onVoucherInputChange}
          onApply={onApplyVoucher}
          onRemove={onRemoveVoucher}
        />
        <OrderSummary subtotal={subtotal} discount={discount} tax={tax} total={total} />
        <button
          onClick={onCheckout}
          disabled={items.length === 0 || status === 'loading'}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Memproses...
            </>
          ) : (
            'Proses Pesanan'
          )}
        </button>
      </div>
    </aside>
  )
}

function CartHeader({ totalItems }: { totalItems: number }) {
  return (
    <div className="shrink-0 flex items-center gap-2 border-b border-neutral-200 px-4 py-3.5">
      <ShoppingCart className="size-4 text-neutral-600" />
      <h2 className="text-sm font-bold text-neutral-800">Order Detail</h2>
      {totalItems > 0 && (
        <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white tabular-nums">
          {totalItems > 99 ? '99+' : totalItems}
        </span>
      )}
    </div>
  )
}
