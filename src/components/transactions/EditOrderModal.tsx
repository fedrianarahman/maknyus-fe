import { useState } from 'react'
import type { SaleTransaction, PaymentStatus } from '@/types/transactions'
import ModalShell from './ModalShell'

const STATUS_OPTIONS: PaymentStatus[] = ['Lunas', 'Pending', 'Batal']

interface Props {
  tx: SaleTransaction
  onSave: (id: string, status: PaymentStatus, tableNo: string) => void
  onClose: () => void
}

export default function EditOrderModal({ tx, onSave, onClose }: Props) {
  const [status,  setStatus]  = useState<PaymentStatus>(tx.status)
  const [tableNo, setTableNo] = useState(tx.tableNo)

  const inputCls = 'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-800 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-colors'

  return (
    <ModalShell
      title="Edit Transaksi"
      subtitle={`Order ${tx.orderId}`}
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors">
            Batal
          </button>
          <button
            onClick={() => { onSave(tx.id, status, tableNo); onClose() }}
            className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition-colors"
          >
            Simpan
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-neutral-700">Status Payment</label>
          <select value={status} onChange={e => setStatus(e.target.value as PaymentStatus)} className={inputCls}>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-neutral-700">No. Meja</label>
          <input
            type="text"
            value={tableNo}
            onChange={e => setTableNo(e.target.value)}
            placeholder="Contoh: A1"
            className={inputCls}
          />
        </div>
      </div>
    </ModalShell>
  )
}
