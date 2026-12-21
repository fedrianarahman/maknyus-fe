import { useState } from 'react'
import type { Expense } from '@/types/transactions'
import ModalShell from './ModalShell'
import CurrencyInput from '../ui/CurrencyInput'

interface Props {
  onAdd: (e: Expense) => void
  onClose: () => void
}

export default function AddExpenseModal({ onAdd, onClose }: Props) {
  const [type,   setType]   = useState('')
  const [amount, setAmount] = useState('')

  const isValid = type.trim() !== '' && Number(amount) > 0 

  const inputCls = 'w-full rounded border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-800 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-colors'

  function handleSubmit() {
    if (!isValid) return
    onAdd({
      id:     'e-' + Date.now(),
      type:   type.trim(),
      amount: Number(amount),
      
    })
    onClose()
  }

  return (
    <ModalShell
      title="Tambah Pengeluaran"
      subtitle="Catat pengeluaran baru."
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="rounded cursor-pointer border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors">
            Batal
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className="rounded cursor-pointer bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50 transition-colors"
          >
            Simpan
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-neutral-700">Jenis Pengeluaran</label>
          <input
            type="text"
            value={type}
            onChange={e => setType(e.target.value)}
            placeholder="Contoh: Belanja Bahan Baku"
            className={inputCls}
          />
        </div>
        <div>
         <CurrencyInput
                     label="Harga"
                     value={amount}
                     onChange={raw => setAmount(raw)}
                     placeholder="0"
                   />
        </div>
       
      </div>
    </ModalShell>
  )
}
