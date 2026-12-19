import SearchInput from './SearchInput'
import PaginationControls from './PaginationControls'

interface Props {
  search: string
  onSearchChange: (v: string) => void
  page: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}

export default function MenuHeaderBar({ search, onSearchChange, page, totalPages, onPrev, onNext }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-lg font-bold text-neutral-800 shrink-0">All Menu</h2>
      <div className="flex items-center gap-2 ml-auto">
        <SearchInput value={search} onChange={onSearchChange} />
        <PaginationControls page={page} totalPages={totalPages} onPrev={onPrev} onNext={onNext} />
      </div>
    </div>
  )
}
