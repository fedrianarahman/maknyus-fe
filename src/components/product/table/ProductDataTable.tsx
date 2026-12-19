import { useEffect, useMemo, useRef, useState } from 'react'
import DataTable, { type TableColumn } from 'react-data-table-component'
import { Eye, MoreVertical, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { formatRupiah } from '@/lib/format'
import type { Product, ProductVariant } from '@/types/product'
import StatusBadge from './StatusBadge'

// ─── Custom styles ────────────────────────────────────────────────────────────

const tableCustomStyles = {
  headRow: {
    style: {
      backgroundColor: '#F8F9FB',
      borderBottomColor: '#EEEEEE',
      minHeight: '44px',
    },
  },
  headCells: {
    style: {
      fontSize: '11px',
      fontWeight: '700',
      color: '#8A8A8A',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
      paddingLeft: '16px',
      paddingRight: '16px',
    },
  },
  rows: {
    style: {
      minHeight: '56px',
      borderBottomColor: '#EEEEEE',
    },
  },
  cells: {
    style: {
      paddingLeft: '16px',
      paddingRight: '16px',
      fontSize: '13px',
      color: '#1A1A1A',
    },
  },
  pagination: {
    style: {
      borderTopColor: '#EEEEEE',
      fontSize: '12px',
      color: '#8A8A8A',
    },
  },
}

// ─── Product photo cell ───────────────────────────────────────────────────────

function ProductPhoto({ src, name }: { src: string; name: string }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className="size-10 rounded-md object-cover border border-[#EEEEEE]"
      />
    )
  }
  return (
    <div className="size-10 rounded-md bg-orange-50 border border-[#EEEEEE] flex items-center justify-center text-base select-none">
      🍽️
    </div>
  )
}

// ─── Action dropdown ──────────────────────────────────────────────────────────

interface ActionDropdownProps {
  product: Product
  onView: (p: Product) => void
  onEdit: (p: Product) => void
  onDelete: (p: Product) => void
}

function ActionDropdown({ product, onView, onEdit, onDelete }: ActionDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex size-8 items-center justify-center rounded-md hover:bg-[#F8F9FB] transition-colors"
      >
        <MoreVertical className="size-4 text-[#8A8A8A]" />
      </button>

      {open && (
        <div className="absolute right-0 top-9 z-50 w-36 rounded-xl border border-[#EEEEEE] bg-white py-1 shadow-lg">
          <button
            onClick={() => { setOpen(false); onView(product) }}
            className="flex w-full items-center gap-2 px-3 py-2 text-xs text-[#1A1A1A] hover:bg-[#F8F9FB] transition-colors"
          >
            <Eye className="size-3.5 text-blue-500" /> View
          </button>
          <button
            onClick={() => { setOpen(false); onEdit(product) }}
            className="flex w-full items-center gap-2 px-3 py-2 text-xs text-[#1A1A1A] hover:bg-[#F8F9FB] transition-colors"
          >
            <Pencil className="size-3.5 text-orange-500" /> Edit
          </button>
          <div className="my-1 border-t border-[#EEEEEE]" />
          <button
            onClick={() => { setOpen(false); onDelete(product) }}
            className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 className="size-3.5" /> Delete
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

interface ProductDataTableProps {
  products: Product[]
  selectedVariant: ProductVariant
  search: string
  onSearchChange: (value: string) => void
  onAddClick: () => void
  onView: (product: Product) => void
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export default function ProductDataTable({
  products,
  selectedVariant,
  search,
  onSearchChange,
  onAddClick,
  onView,
  onEdit,
  onDelete,
}: ProductDataTableProps) {
  const tableData = useMemo(() => {
    const q = search.toLowerCase()
    return products
      .filter((p) => p.variant === selectedVariant)
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          String(p.price).includes(q) ||
          p.status.toLowerCase().includes(q),
      )
  }, [products, selectedVariant, search])

  const columns: TableColumn<Product>[] = useMemo(
    () => [
      {
        name: 'No',
        width : "60px",
        cell: (row) => (
          <span className="font-medium text-[#8A8A8A]">
            {tableData.indexOf(row) + 1}
          </span>
        ),
      },
      {
        name: 'Photo',
        
        cell: (row) => <ProductPhoto src={row.photo} name={row.name} />,
      },
      {
        name: 'Nama Product',
        selector: (row) => row.name,
        sortable: true,
        cell: (row) => <span className="font-medium text-[#1A1A1A]">{row.name}</span>,
      },
      {
        name: 'Harga',
        selector: (row) => row.price,
        sortable: true,
        cell: (row) => <span className="font-semibold text-[#1A1A1A]">{formatRupiah(row.price)}</span>,
      },
      {
        name: 'Variant',
        selector: (row) => row.variant,
        sortable: true,
        cell: (row) => <span className="text-[#8A8A8A]">{row.variant}</span>,
      },
      {
        name: 'Status',
        selector: (row) => row.status,
        sortable: true,
        cell: (row) => <StatusBadge status={row.status} />,
      },
      {
        name: 'Action',
        
        cell: (row) => (
          <ActionDropdown
            product={row}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ),
      },
    ],
    [tableData, onView, onEdit, onDelete],
  )

  return (
    <div className="rounded-md bg-white shadow-[6px_6px_14px_rgba(0,0,0,0.07),-4px_-4px_10px_rgba(255,255,255,0.9)] overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[#EEEEEE] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-bold text-[#1A1A1A]">Daftar Produk</h2>
          <p className="text-[11px] text-[#8A8A8A]">
            Menampilkan produk kategori{' '}
            <span className="font-semibold text-[#EE761D]">{selectedVariant}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-[#BBBBBB]" />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-44 rounded border border-[#EEEEEE] bg-[#F8F9FB] py-2 pl-8 pr-3 text-xs text-[#1A1A1A] outline-none placeholder:text-[#BBBBBB] focus:border-[#EE761D] transition-colors"
            />
          </div>

          {/* Add button */}
          <button
            onClick={onAddClick}
            className="flex items-center gap-1.5 rounded bg-[#EE761D] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
          >
            <Plus className="size-3.5" />
            Tambah Product
          </button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={tableData}
        customStyles={tableCustomStyles}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50]}
        noDataComponent={
          <div className="py-12 text-center">
            <p className="text-sm text-[#8A8A8A]">Tidak ada produk ditemukan.</p>
          </div>
        }
        highlightOnHover
        pointerOnHover
      />
    </div>
  )
}
