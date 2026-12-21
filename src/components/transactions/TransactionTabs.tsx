export type TabId = 'penjualan' | 'pengeluaran'

const TABS: { id: TabId; label: string }[] = [
  { id: 'penjualan',   label: 'Penjualan'   },
  { id: 'pengeluaran', label: 'Pengeluaran' },
]

interface Props {
  active: TabId
  onChange: (t: TabId) => void
}

export default function TransactionTabs({ active, onChange }: Props) {
  return (
    <div className="flex   items-center rounded p-1 shadow bg-white  gap-1">
      {TABS.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={[
            'relative rounded  cursor-pointer px-5 py-1.5 text-sm font-semibold transition-all duration-200',
            active === t.id
              ? 'bg-amber-600 text-white  text-neutral-900 shadow-sm'
              : 'text-neutral-500 hover:text-neutral-700',
          ].join(' ')}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
