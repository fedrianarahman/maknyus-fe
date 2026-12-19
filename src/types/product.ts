// ─── Core domain types ────────────────────────────────────────────────────────

export type ProductStatus = 'Tersedia' | 'Tidak Tersedia' | 'Habis'
export type ProductVariant = 'Bakso' | 'Bakmie & Kwetiau' | 'Bakso Aci' | 'Rice Bowl'| 'Seblak'  | 'Sop & Soto' | 'Juz & Minuman'
export type FormMode = 'create' | 'edit'

export interface Product {
  id: number
  photo: string // object-url or empty string
  name: string
  price: number
  variant: ProductVariant
  status: ProductStatus
}

// ─── Form state ───────────────────────────────────────────────────────────────

export interface ProductFormState {
  name: string
  price: string
  variant: ProductVariant
  status: ProductStatus
  photoFile: File | null
  photoPreview: string
}

// ─── Variant config ───────────────────────────────────────────────────────────

export interface VariantConfig {
  label: ProductVariant
  emoji: string
}

export const VARIANT_LIST: VariantConfig[] = [
  { label: 'Bakso',            emoji: '🍢' },
  { label: 'Bakmie & Kwetiau', emoji: '🍜' },
  { label: 'Bakso Aci',        emoji: '🧆' },
  { label: 'Rice Bowl',        emoji: '🍚' },
  { label: 'Sop & Soto',        emoji: '🍚' },
  { label: 'Seblak',        emoji: '🍚' },
  { label: 'Juz & Minuman',        emoji: '🍚' },
]

export const STATUS_OPTIONS: ProductStatus[] = ['Tersedia', 'Tidak Tersedia', 'Habis']

// ─── Form helpers ─────────────────────────────────────────────────────────────

export function emptyForm(variant: ProductVariant): ProductFormState {
  return { name: '', price: '', variant, status: 'Tersedia', photoFile: null, photoPreview: '' }
}

export function formFromProduct(p: Product): ProductFormState {
  return {
    name: p.name,
    price: String(p.price),
    variant: p.variant,
    status: p.status,
    photoFile: null,
    photoPreview: p.photo,
  }
}

export function nextProductId(products: Product[]): number {
  return products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1
}
