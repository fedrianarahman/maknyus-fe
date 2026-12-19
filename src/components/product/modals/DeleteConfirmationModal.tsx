import { Trash2 } from 'lucide-react'
import type { Product } from '@/types/product'

interface DeleteConfirmationModalProps {
  product: Product
  onConfirm: () => void
  onCancel: () => void
}

export default function DeleteConfirmationModal({
  product,
  onConfirm,
  onCancel,
}: DeleteConfirmationModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl">

        {/* Body */}
        <div className="px-6 pt-6 pb-4 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-red-100">
            <Trash2 className="size-5 text-red-600" />
          </div>
          <h2 className="text-base font-bold text-[#1A1A1A]">Hapus Product?</h2>
          <p className="mt-2 text-xs text-[#8A8A8A] leading-relaxed">
            Apakah kamu yakin ingin menghapus{' '}
            <span className="font-semibold text-[#1A1A1A]">"{product.name}"</span>?
            Data yang sudah dihapus tidak dapat dikembalikan.
          </p>
        </div>

        {/* Footer */}
        <div className="flex gap-2 border-t border-[#EEEEEE] px-6 py-4">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-[#EEEEEE] bg-white py-2 text-sm font-medium text-[#1A1A1A] hover:bg-[#F8F9FB] transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-600 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  )
}
