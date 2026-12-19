import { X } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  maxW?: string
}

export default function ModalShell({ title, subtitle, onClose, children, footer, maxW = 'max-w-lg' }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={`w-full ${maxW} rounded-2xl bg-white shadow-2xl flex flex-col max-h-[90vh]`}>
        {/* header */}
        <div className="flex items-start justify-between border-b border-neutral-100 px-6 py-4 shrink-0">
          <div>
            <h2 className="text-sm font-bold text-neutral-800">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-neutral-500">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="ml-4 rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 transition-colors">
            <X className="size-4" />
          </button>
        </div>

        {/* body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4">{children}</div>

        {/* footer */}
        {footer && (
          <div className="shrink-0 border-t border-neutral-100 px-6 py-4 flex justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
