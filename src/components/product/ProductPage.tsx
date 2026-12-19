import { useCallback, useMemo, useState } from 'react'
import { toast } from 'sonner'

import { INITIAL_PRODUCTS } from '@/data/product-data'
import {
  VARIANT_LIST,
  emptyForm,
  formFromProduct,
  nextProductId,
  type FormMode,
  type Product,
  type ProductFormState,
  type ProductVariant,
} from '@/types/product'

import VariantMenu from './widgets/VariantMenu'
import ProductDataTable from './table/ProductDataTable'
import ProductFormModal from './modals/ProductFormModal'
import ProductDetailModal from './modals/ProductDetailModal'
import DeleteConfirmationModal from './modals/DeleteConfirmationModal'

// ─── Modal state discriminated union ─────────────────────────────────────────

type ModalState =
  | { type: 'none' }
  | { type: 'form'; mode: FormMode; product?: Product }
  | { type: 'detail'; product: Product }
  | { type: 'delete'; product: Product }

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>('Bakso')
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState<ModalState>({ type: 'none' })
  const [form, setForm] = useState<ProductFormState>(emptyForm('Bakso'))

  // ── Derived state ─────────────────────────────────────────────────────────

  const counts = useMemo(() => {
    const c = {} as Record<ProductVariant, number>
    VARIANT_LIST.forEach(({ label }) => {
      c[label] = products.filter((p) => p.variant === label).length
    })
    return c
  }, [products])

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleVariantSelect = useCallback((variant: ProductVariant) => {
    setSelectedVariant(variant)
    setSearch('')
  }, [])

  const handleAddClick = useCallback(() => {
    setForm(emptyForm(selectedVariant))
    setModal({ type: 'form', mode: 'create' })
  }, [selectedVariant])

  const handleEditClick = useCallback((product: Product) => {
    setForm(formFromProduct(product))
    setModal({ type: 'form', mode: 'edit', product })
  }, [])

  const handleViewClick = useCallback((product: Product) => {
    setModal({ type: 'detail', product })
  }, [])

  const handleDeleteClick = useCallback((product: Product) => {
    setModal({ type: 'delete', product })
  }, [])

  const handleFormSubmit = useCallback(() => {
    if (!form.name.trim() || !form.price || Number(form.price) <= 0) return

    if (modal.type !== 'form') return

    if (modal.mode === 'create') {
      const newProduct: Product = {
        id: nextProductId(products),
        photo: form.photoPreview,
        name: form.name.trim(),
        price: Number(form.price),
        variant: form.variant,
        status: form.status,
      }
      setProducts((prev) => [newProduct, ...prev])
      toast.success('Product berhasil ditambahkan!')
    } else {
      if (!modal.product) return
      setProducts((prev) =>
        prev.map((p) =>
          p.id === modal.product!.id
            ? {
                ...p,
                name: form.name.trim(),
                price: Number(form.price),
                variant: form.variant,
                status: form.status,
                photo: form.photoPreview,
              }
            : p,
        ),
      )
      toast.success('Product berhasil diperbarui!')
    }

    setModal({ type: 'none' })
  }, [form, modal, products])

  const handleDeleteConfirm = useCallback(() => {
    if (modal.type !== 'delete') return
    setProducts((prev) => prev.filter((p) => p.id !== modal.product.id))
    setModal({ type: 'none' })
    toast.success('Product berhasil dihapus!')
  }, [modal])

  const handleClose = useCallback(() => setModal({ type: 'none' }), [])

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-full space-y-5">
      {/* Page header */}
      <div>
        <h1 className="text-lg font-bold text-[#1A1A1A]">Product Management</h1>
        <p className="text-xs text-[#8A8A8A]">Kelola produk berdasarkan kategori variant.</p>
      </div>

      {/* Variant menu */}
      <VariantMenu
        selected={selectedVariant}
        counts={counts}
        onSelect={handleVariantSelect}
      />

      {/* Data table */}
      <ProductDataTable
        products={products}
        selectedVariant={selectedVariant}
        search={search}
        onSearchChange={setSearch}
        onAddClick={handleAddClick}
        onView={handleViewClick}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      {/* Modals */}
      {modal.type === 'form' && (
        <ProductFormModal
          mode={modal.mode}
          form={form}
          onFormChange={setForm}
          onSubmit={handleFormSubmit}
          onClose={handleClose}
        />
      )}

      {modal.type === 'detail' && (
        <ProductDetailModal
          product={modal.product}
          onClose={handleClose}
        />
      )}

      {modal.type === 'delete' && (
        <DeleteConfirmationModal
          product={modal.product}
          onConfirm={handleDeleteConfirm}
          onCancel={handleClose}
        />
      )}
    </div>
  )
}
