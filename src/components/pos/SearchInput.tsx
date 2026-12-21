import { Search, X } from 'lucide-react'

interface Props { value: string; onChange: (v: string) => void }

export default function SearchInput({ value, onChange }: Props) {
  return (
    <div className="relative w-56">
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Cari menu..."
        className="h-8 w-full rounded-md border border-neutral-200 bg-neutral-50 py-1.5 pl-8 pr-7 text-sm outline-none placeholder:text-neutral-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  )
}
