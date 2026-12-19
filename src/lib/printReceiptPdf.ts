import type { SaleTransaction } from '@/types/transactions'

function idr(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
}

function fmt(iso: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(iso))
}

export function printReceiptPdf(tx: SaleTransaction) {
  const subtotal = tx.items.reduce((s, i) => s + i.qty * i.price, 0)

  const rows = tx.items.map(i => `
    <tr>
      <td>${i.name}</td>
      <td style="text-align:center">${i.qty}</td>
      <td style="text-align:right">${idr(i.price)}</td>
      <td style="text-align:right">${idr(i.qty * i.price)}</td>
    </tr>`).join('')

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8"/>
  <title>Struk — ${tx.orderId}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 13px; color: #111; padding: 32px; max-width: 480px; margin: auto; }
    .header { text-align: center; margin-bottom: 20px; }
    .header h1 { font-size: 20px; font-weight: 700; letter-spacing: .5px; }
    .header p  { font-size: 11px; color: #555; margin-top: 2px; }
    .divider   { border: none; border-top: 1px dashed #ccc; margin: 14px 0; }
    .meta      { display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 12px; }
    .meta span { color: #666; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    thead th { border-bottom: 1px solid #ddd; padding: 6px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: .4px; color: #555; }
    tbody td { padding: 7px 4px; vertical-align: top; }
    tbody tr:nth-child(even) td { background: #fafafa; }
    .totals { margin-top: 14px; }
    .totals .row { display: flex; justify-content: space-between; padding: 3px 0; font-size: 12px; }
    .totals .row.total { font-size: 14px; font-weight: 700; border-top: 1px solid #111; padding-top: 8px; margin-top: 6px; }
    .footer { margin-top: 24px; text-align: center; font-size: 11px; color: #888; }
    @media print {
      body { padding: 0; }
      button { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🍢 Maknyus</h1>
    <p>Jl. Rasa Enak No. 88, Kota Lezat</p>
    <p>Telp: (021) 8888-9999 · IG: @maknyus.id</p>
  </div>

  <hr class="divider"/>

  <div class="meta"><span>No. Order</span><strong>${tx.orderId}</strong></div>
  <div class="meta"><span>Tanggal</span><strong>${fmt(tx.date)}</strong></div>
  <div class="meta"><span>No. Meja</span><strong>${tx.tableNo}</strong></div>
  <div class="meta"><span>Status</span><strong>${tx.status}</strong></div>

  <hr class="divider"/>

  <table>
    <thead>
      <tr>
        <th style="text-align:left">Item</th>
        <th style="text-align:center">Qty</th>
        <th style="text-align:right">Harga</th>
        <th style="text-align:right">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <div class="totals">
    <div class="row"><span>Subtotal</span><span>${idr(subtotal)}</span></div>
    ${tx.discount > 0 ? `<div class="row"><span>Diskon${tx.voucher ? ` (${tx.voucher})` : ''}</span><span>− ${idr(tx.discount)}</span></div>` : ''}
    <div class="row"><span>PPN 10%</span><span>${idr(tx.tax)}</span></div>
    <div class="row total"><span>TOTAL</span><span>${idr(tx.total)}</span></div>
  </div>

  <hr class="divider"/>
  <div class="footer">
    <p>Terima kasih telah berkunjung!</p>
    <p>Simpan struk ini sebagai bukti pembayaran.</p>
  </div>

  <script>window.onload = () => window.print()</script>
</body>
</html>`

  const win = window.open('', '_blank')
  if (!win) return
  win.document.write(html)
  win.document.close()
}
