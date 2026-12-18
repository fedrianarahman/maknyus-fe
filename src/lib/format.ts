const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

/** 2450000 -> "Rp 2.450.000" */
export function formatRupiah(amount: number): string {
  return rupiah.format(amount)
}

/** Tanggal selalu dihitung dalam zona waktu WIB, apa pun setelan perangkatnya. */
export function formatDate(
  date: Date | string | number = new Date(),
  dateStyle: 'full' | 'long' | 'medium' | 'short' = 'full',
): string {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    dateStyle,
  }).format(new Date(date))
}
