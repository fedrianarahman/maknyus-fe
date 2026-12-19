import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  page: number
  totalPages: number
  onPrev: () => void
  onNext: () => void
}

export default function PaginationControls({ page, totalPages, onPrev, onNext }: Props) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs text-neutral-400 tabular-nums">{page}/{totalPages}</span>
      <button
        onClick={onPrev}
        disabled={page <= 1}
        className="flex size-7 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-colors hover:border-orange-400 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        onClick={onNext}
        disabled={page >= totalPages}
        className="flex size-7 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-colors hover:border-orange-400 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}
