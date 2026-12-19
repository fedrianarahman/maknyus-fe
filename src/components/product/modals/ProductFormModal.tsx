import { useRef } from 'react'
import { Upload, X } from 'lucide-react'
import { VARIANT_LIST, STATUS_OPTIONS, type ProductFormState, type FormMode } from '@/types/product'
import SelectInput, { type SelectOption } from '@/components/ui/SelectInput'
import CurrencyInput from '@/components/ui/CurrencyInput'

// build option arrays once — shape matches SelectOption
const variantOptions: SelectOption[] = VARIANT_LIST.map(({ label }) => ({
  value: label,
  label,
}))

const statusOptions: SelectOption[] = STATUS_OPTIONS.map((s) => ({
  value: s,
  label: s,
}))

interface ProductFormModalProps {
  mode: FormMode
  form: ProductFormState
  onFormChange: (form: ProductFormState) => void
  onSubmit: () => void
  onClose: () => void
}

export default function ProductFormModal({
  mode,
  form,
  onFormChange,
  onSubmit,
  onClose,
}: ProductFormModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isValid =
    form.name.trim() !== '' &&
    form.price !== '' &&
    Number(form.price) > 0 &&
    form.variant !== '' &&
    form.status !== ''

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (form.photoPreview && form.photoFile) URL.revokeObjectURL(form.photoPreview)
    const url = URL.createObjectURL(file)
    onFormChange({ ...form, photoFile: file, photoPreview: url })
  }

  const removePhoto = () => {
    if (form.photoPreview && form.photoFile) URL.revokeObjectURL(form.photoPreview)
    onFormChange({ ...form, photoFile: null, photoPreview: '' })
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
      <div className="w-full max-w-md rounded-md bg-white shadow-2xl">

        {/* ── Header ── */}
        <div className="flex items-start justify-between border-b border-[#EEEEEE] px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-[#1A1A1A]">
              {mode === 'create' ? 'Tambah Product' : 'Edit Product'}
            </h2>
            <p className="mt-0.5 text-xs text-[#8A8A8A]">
              {mode === 'create'
                ? 'Tambahkan produk baru ke dalam daftar produk.'
                : 'Perbarui data produk yang sudah ada.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-[#F8F9FB] transition-colors"
          >
            <X className="size-4 text-[#8A8A8A]" />
          </button>
        </div>

        {/* ── Body ── */}
        <div className="max-h-[65vh] overflow-y-auto px-6 py-4 space-y-4">

          {/* Photo */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">Photo</label>
            {form.photoPreview ? (
              <div className="relative inline-block">
                <img
                  src={form.photoPreview}
                  alt="preview"
                  className="h-24 w-24 rounded-xl object-cover border border-[#EEEEEE]"
                />
                <button
                  onClick={removePhoto}
                  className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-red-500 text-white shadow"
                >
                  <X className="size-3" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[#EEEEEE] py-5 hover:border-orange-300 hover:bg-orange-50/40 transition-colors"
              >
                <Upload className="size-5 text-[#8A8A8A]" />
                <span className="text-xs text-[#8A8A8A]">Upload Photo</span>
                <span className="text-[10px] text-[#BBBBBB]">JPG, PNG, WEBP</span>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFile}
            />
          </div>

          {/* Nama Product */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1A1A1A]">
              Nama Product
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => onFormChange({ ...form, name: e.target.value })}
              placeholder="Masukkan nama produk"
              className="w-full rounded-md border border-[#E0E0E0] bg-[#F8F9FB] px-3 py-2.5 text-sm text-[#1A1A1A] outline-none placeholder:text-[#BBBBBB] focus:border-[#EE761D] focus:ring-2 focus:ring-[#EE761D]/20 transition-colors"
            />
          </div>

          {/* Harga */}
          <CurrencyInput
            label="Harga"
            value={form.price}
            onChange={(raw) => onFormChange({ ...form, price: raw })}
            placeholder="0"
          />

          {/* Variant — custom select */}
          <SelectInput
            label="Variant"
            placeholder="Pilih variant..."
            options={variantOptions}
            value={form.variant}
            onChange={(val) =>
              onFormChange({ ...form, variant: val as ProductFormState['variant'] })
            }
            clearable
          />

          {/* Status — custom select */}
          <SelectInput
            label="Status"
            placeholder="Pilih status..."
            options={statusOptions}
            value={form.status}
            onChange={(val) =>
              onFormChange({ ...form, status: val as ProductFormState['status'] })
            }
            clearable
          />
        </div>

        {/* ── Footer ── */}
        <div className="flex justify-end gap-2 border-t border-[#EEEEEE] px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-md border border-[#EEEEEE] bg-white px-4 py-2 text-sm font-medium text-[#1A1A1A] hover:bg-[#F8F9FB] transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onSubmit}
            disabled={!isValid}
            className="rounded-md bg-[#EE761D] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 disabled:opacity-50 transition-colors"
          >
            {mode === 'create' ? 'Simpan Product' : 'Simpan Perubahan'}
          </button>
        </div>
      </div>
    </div>
  )
}
