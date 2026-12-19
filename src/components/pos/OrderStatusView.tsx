import { formatRupiah } from '@/lib/currency'

interface SuccessProps {
  orderNumber: string
  total: number
  onReset: () => void
}

export function OrderSuccessView({ orderNumber, total, onReset }: SuccessProps) {
  return (
    <div className="animate-fade-in-up flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10">
      {/* animated checkmark circle */}
      <div className="animate-checkmark-pop flex size-20 items-center justify-center rounded-full bg-green-100">
        <svg viewBox="0 0 52 52" className="size-10" fill="none">
          <circle cx="26" cy="26" r="24" stroke="#16a34a" strokeWidth="3" fill="none" opacity="0.3" />
          <path
            d="M14 27l8 8 16-16"
            stroke="#16a34a"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="60"
            className="animate-checkmark-draw"
          />
        </svg>
      </div>

      <div className="text-center">
        <p className="text-base font-bold text-neutral-800">Pesanan Berhasil!</p>
        <p className="mt-1 text-xs text-neutral-500">Terima kasih telah memesan.</p>
      </div>

      <div className="w-full rounded-xl border border-neutral-100 bg-neutral-50 p-4 text-center">
        <p className="text-[11px] text-neutral-400 uppercase tracking-wide">No. Order</p>
        <p className="mt-0.5 font-mono text-sm font-bold text-neutral-800">{orderNumber}</p>
        <div className="my-3 border-t border-dashed border-neutral-200" />
        <p className="text-[11px] text-neutral-400 uppercase tracking-wide">Total Bayar</p>
        <p className="mt-0.5 text-lg font-bold text-orange-600">{formatRupiah(total)}</p>
      </div>

      <button
        onClick={onReset}
        className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
      >
        Buat Pesanan Baru
      </button>
    </div>
  )
}

interface FailedProps {
  onRetry: () => void
  onBack: () => void
}

export function OrderFailedView({ onRetry, onBack }: FailedProps) {
  return (
    <div className="animate-fade-in-up flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10">
      {/* animated X */}
      <div className="animate-error-shake flex size-20 items-center justify-center rounded-full bg-red-100">
        <svg viewBox="0 0 52 52" className="size-10" fill="none">
          <circle cx="26" cy="26" r="24" stroke="#dc2626" strokeWidth="3" fill="none" opacity="0.3" />
          <path d="M17 17l18 18M35 17l-18 18" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="text-center">
        <p className="text-base font-bold text-neutral-800">Pesanan Gagal</p>
        <p className="mt-1 text-xs text-neutral-500">
          Terjadi kesalahan saat memproses pesanan. Silakan coba lagi.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        <button
          onClick={onRetry}
          className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
        >
          Coba Lagi
        </button>
        <button
          onClick={onBack}
          className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          Kembali
        </button>
      </div>
    </div>
  )
}
