const fmt = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** 18000 → "Rp 18.000" */
export function formatRupiah(amount: number): string {
  return fmt.format(amount)
}
