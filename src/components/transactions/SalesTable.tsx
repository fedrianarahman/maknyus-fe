import { useMemo, useState } from 'react'
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { DateRange } from 'react-day-picker'
import { startOfDay, endOfDay, isWithinInterval, parseISO } from 'date-fns'
import type { SaleTransaction } from '@/types/transactions'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import PaymentBadge from './PaymentBadge'
import SalesRowActions from './SalesRowActions'

// ── helpers ───────────────────────────────────────────────────────────────────

function isoToShort(iso: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(iso))
}

const PAGE_SIZE_OPTIONS = [10, 25, 50]

function TH({ children, right, center }: { children: React.ReactNode; right?: boolean; center?: boolean }) {
  return (
    <th className={[
      'px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-neutral-400 whitespace-nowrap',
      right ? 'text-right' : center ? 'text-center' : 'text-left',
    ].join(' ')}>
      {children}
    </th>
  )
}

// ── main ──────────────────────────────────────────────────────────────────────

interface Props {
  rows: SaleTransaction[]
  onView:  (tx: SaleTransaction) => void
  onEdit:  (tx: SaleTransaction) => void
  onPrint: (tx: SaleTransaction) => void
}

export default function SalesTable({ rows, onView, onEdit, onPrint }: Props) {
  const [search,    setSearch]    = useState('')
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)
  const [pageSize,  setPageSize]  = useState(10)
  const [page,      setPage]      = useState(1)

  // ── filter ────────────────────────────────────────────────────────────────

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return rows.filter(tx => {
      const matchQ = !q ||
        tx.orderId.toLowerCase().includes(q) ||
        tx.tableNo.toLowerCase().includes(q) ||
        tx.status.toLowerCase().includes(q)

      let matchDate = true
      if (dateRange?.from) {
        const txDate = parseISO(tx.date)
        const from   = startOfDay(dateRange.from)
        const to     = dateRange.to ? endOfDay(dateRange.to) : endOfDay(dateRange.from)
        matchDate    = isWithinInterval(txDate, { start: from, end: to })
      }

      return matchQ && matchDate
    })
  }, [rows, search, dateRange])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage   = Math.min(page, totalPages)
  const paged      = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  function handleSearch(v: string) { setSearch(v);   setPage(1) }
  function handleRange(r: DateRange | undefined) { setDateRange(r); setPage(1) }

  const hasFilter = search || dateRange?.from

  // ── render ────────────────────────────────────────────────────────────────

  return (
    <div className="rounded-md border border-neutral-100 bg-white shadow-sm overflow-hidden">

      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-neutral-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-bold text-neutral-800">Riwayat Penjualan</h2>
          <p className="text-[11px] text-neutral-400">
            {filtered.length} transaksi{hasFilter ? ' ditemukan' : ' total'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-neutral-400" />
            <input
              value={search}
              onChange={e => handleSearch(e.target.value)}
              placeholder="Cari order, meja, status..."
              className={[
                'h-8 w-52 rounded border border-neutral-200 bg-neutral-50 pl-8 text-xs text-neutral-800',
                'outline-none placeholder:text-neutral-400',
                'focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-colors',
                search ? 'pr-7' : 'pr-2.5',
              ].join(' ')}
            />
            {search && (
              <button
                onClick={() => handleSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Date range picker (shadcn Popover + Calendar) */}
          <DateRangePicker
            value={dateRange}
            onChange={handleRange}
            placeholder="Filter tanggal"
            align="end"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {paged.length === 0 ? (
          <div className="py-14 text-center text-sm text-neutral-400">Tidak ada data transaksi.</div>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50">
                <TH>No</TH>
                <TH>ID Order</TH>
                <TH>Tgl Transaksi</TH>
                <TH center>Status Payment</TH>
                <TH center>No Meja</TH>
                <TH right>Action</TH>
              </tr>
            </thead>
            <tbody>
              {paged.map((tx, i) => (
                <tr key={tx.id} className="border-b border-neutral-50 last:border-0 hover:bg-orange-50/30 transition-colors">
                  <td className="px-4 py-3 text-xs text-neutral-400 font-medium tabular-nums">
                    {(safePage - 1) * pageSize + i + 1}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-neutral-700">{tx.orderId}</td>
                  <td className="px-4 py-3 text-xs text-neutral-600 whitespace-nowrap">{isoToShort(tx.date)}</td>
                  <td className="px-4 py-3 text-center"><PaymentBadge status={tx.status} /></td>
                  <td className="px-4 py-3 text-center text-xs font-semibold text-neutral-700">{tx.tableNo}</td>
                  <td className="px-4 py-3 text-right">
                    <SalesRowActions
                      tx={tx}
                      onView={() => onView(tx)}
                      onEdit={() => onEdit(tx)}
                      onPrint={() => onPrint(tx)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer — rows per page + pagination */}
      <div className="flex flex-col items-center gap-3 border-t border-neutral-100 px-5 py-3 sm:flex-row sm:justify-between">
        {/* rows per page */}
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <span>Tampilkan</span>
          <select
            value={pageSize}
            onChange={e => { setPageSize(Number(e.target.value)); setPage(1) }}
            className="rounded-lg border border-neutral-200 bg-neutral-50 px-2 py-1 text-xs text-neutral-700 outline-none focus:border-orange-400 transition-colors"
          >
            {PAGE_SIZE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <span>baris per halaman</span>
        </div>

        {/* pagination */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-neutral-400 tabular-nums mr-1">
            {filtered.length === 0
              ? '0'
              : `${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, filtered.length)}`
            } dari {filtered.length}
          </span>

          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:border-orange-400 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="size-3.5" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(p => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
            .reduce<(number | '...')[]>((acc, p, idx, arr) => {
              if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push('...')
              acc.push(p)
              return acc
            }, [])
            .map((p, idx) =>
              p === '...' ? (
                <span key={`el-${idx}`} className="px-1 text-xs text-neutral-400">…</span>
              ) : (
                <button
                  key={p}
                  onClick={() => setPage(p as number)}
                  className={[
                    'flex size-7 items-center justify-center rounded-lg text-xs font-medium transition-colors',
                    safePage === p
                      ? 'bg-orange-500 text-white'
                      : 'border border-neutral-200 text-neutral-600 hover:border-orange-400 hover:text-orange-500',
                  ].join(' ')}
                >
                  {p}
                </button>
              )
            )}

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="flex size-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:border-orange-400 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
