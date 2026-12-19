/**
 * CurrencyInput — input harga bergaya Mantine.
 *
 * - Prefix "Rp" di kiri, dipisah divider
 * - Format ribuan tampil REAL-TIME saat mengetik  (18000 → 18.000)
 * - Kursor dipertahankan di posisi yang tepat setelah re-format
 * - Terbilang Bahasa Indonesia muncul di bawah
 */
import { useRef, useState } from 'react'

// ─── Terbilang ─────────────────────────────────────────────────────────────────

const SATUAN = [
  '', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan',
  'Sepuluh', 'Sebelas', 'Dua Belas', 'Tiga Belas', 'Empat Belas', 'Lima Belas',
  'Enam Belas', 'Tujuh Belas', 'Delapan Belas', 'Sembilan Belas',
]
const PULUHAN = [
  '', '', 'Dua Puluh', 'Tiga Puluh', 'Empat Puluh', 'Lima Puluh',
  'Enam Puluh', 'Tujuh Puluh', 'Delapan Puluh', 'Sembilan Puluh',
]

function terbilangRatusan(n: number): string {
  if (n === 0) return ''
  if (n < 20)  return SATUAN[n]
  if (n < 100) {
    const sisa = n % 10
    return PULUHAN[Math.floor(n / 10)] + (sisa ? ' ' + SATUAN[sisa] : '')
  }
  const ratus = Math.floor(n / 100)
  const sisa  = n % 100
  const ratusSt = ratus === 1 ? 'Seratus' : SATUAN[ratus] + ' Ratus'
  return ratusSt + (sisa ? ' ' + terbilangRatusan(sisa) : '')
}

function terbilang(n: number): string {
  if (n === 0) return 'Nol Rupiah'
  if (n < 0)   return 'Minus ' + terbilang(-n)

  const parts: string[] = []
  const triliun = Math.floor(n / 1_000_000_000_000); n %= 1_000_000_000_000
  if (triliun) parts.push(terbilangRatusan(triliun) + ' Triliun')
  const miliar  = Math.floor(n / 1_000_000_000);     n %= 1_000_000_000
  if (miliar)  parts.push(terbilangRatusan(miliar)  + ' Miliar')
  const juta    = Math.floor(n / 1_000_000);         n %= 1_000_000
  if (juta)    parts.push(terbilangRatusan(juta)    + ' Juta')
  const ribu    = Math.floor(n / 1_000);             n %= 1_000
  if (ribu)    parts.push(ribu === 1 ? 'Seribu' : terbilangRatusan(ribu) + ' Ribu')
  if (n)       parts.push(terbilangRatusan(n))

  return parts.join(' ') + ' Rupiah'
}

// ─── Format helpers ────────────────────────────────────────────────────────────

/** "18000" → "18.000" (locale id-ID pakai titik sebagai separator ribuan) */
function toFormatted(raw: string): string {
  if (!raw) return ''
  const n = parseInt(raw, 10)
  return isNaN(n) ? '' : n.toLocaleString('id-ID')
}

/** "18.000" → "18000" — hapus semua titik/koma */
function toRaw(formatted: string): string {
  return formatted.replace(/[.,]/g, '')
}

// ─── Component ─────────────────────────────────────────────────────────────────

interface CurrencyInputProps {
  label?: string
  /** Angka mentah sebagai string, mis. "18000". String kosong = belum diisi. */
  value: string
  onChange: (raw: string) => void
  placeholder?: string
  disabled?: boolean
}

export default function CurrencyInput({
  label,
  value,
  onChange,
  placeholder = '0',
  disabled = false,
}: CurrencyInputProps) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const numericValue = value ? parseInt(value, 10) : 0
  const hasValue     = value !== '' && numericValue > 0

  // Selalu tampilkan format ribuan — baik saat fokus maupun tidak
  const displayValue = toFormatted(value)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el        = e.target
    const cursorPos = el.selectionStart ?? 0          // posisi kursor setelah ketik
    const oldFormatted = el.value                     // nilai lama yang sudah diformat (sebelum React re-render)

    // Hitung berapa digit di KIRI kursor sebelum format ulang
    const leftOfCursor  = oldFormatted.slice(0, cursorPos)
    const digitsOnLeft  = leftOfCursor.replace(/[.,]/g, '').length

    // Ambil angka mentah baru
    const raw = toRaw(el.value)
    if (raw === '' || /^\d+$/.test(raw)) {
      onChange(raw)

      // Hitung posisi kursor baru setelah format ulang
      requestAnimationFrame(() => {
        if (!inputRef.current) return
        const newFormatted = toFormatted(raw)
        // Hitung posisi: hitung digit dari kiri sampai digitsOnLeft digit ditemukan
        let digitCount = 0
        let newPos = 0
        for (let i = 0; i < newFormatted.length; i++) {
          if (/\d/.test(newFormatted[i])) digitCount++
          if (digitCount === digitsOnLeft) { newPos = i + 1; break }
        }
        // Kalau digit lebih dari yang ada (append di ujung)
        if (digitCount < digitsOnLeft) newPos = newFormatted.length
        inputRef.current.setSelectionRange(newPos, newPos)
      })
    }
  }

  const handleFocus = () => setFocused(true)
  const handleBlur  = () => setFocused(false)

  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">{label}</label>
      )}

      {/* Input wrapper */}
      <div
        className={[
          'flex items-center rounded-md border bg-[#F8F9FB] transition-colors',
          disabled ? 'cursor-not-allowed opacity-50' : '',
          focused
            ? 'border-[#EE761D] ring-2 ring-[#EE761D]/20'
            : 'border-[#E0E0E0] hover:border-[#CCCCCC]',
        ].join(' ')}
      >
        {/* Prefix */}
        <span className="select-none pl-3 pr-2 text-sm font-medium text-[#8A8A8A]">Rp</span>

        {/* Divider */}
        <span className="h-5 w-px shrink-0 bg-[#E0E0E0]" />

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 bg-transparent py-2.5 pl-2.5 pr-3 text-sm text-[#1A1A1A] outline-none placeholder:text-[#BBBBBB] disabled:cursor-not-allowed"
        />
      </div>

      {/* Terbilang */}
      <div className="mt-1.5 min-h-[16px]">
        {hasValue ? (
          <p className="text-[11px] italic leading-tight text-[#8A8A8A]">
            {terbilang(numericValue)}
          </p>
        ) : (
          <p className="text-[11px] italic leading-tight text-[#CCCCCC]">
            Masukkan nominal harga
          </p>
        )}
      </div>
    </div>
  )
}
