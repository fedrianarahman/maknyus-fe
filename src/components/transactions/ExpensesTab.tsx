import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Expense } from '@/types/transactions'
import { MOCK_EXPENSES } from '@/data/mockTransactions'
import ExpensesTable from './ExpensesTable'
import AddExpenseModal from './AddExpenseModal'

export default function ExpensesTab() {
  const [rows, setRows]     = useState<Expense[]>(MOCK_EXPENSES)
  const [adding, setAdding] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      {/* header bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-neutral-800">Pengeluaran</h2>
          <p className="text-xs text-neutral-500">{rows.length} catatan pengeluaran</p>
        </div>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-1.5 cursor-pointer rounded bg-orange-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
        >
          <Plus className="size-3.5" />
          Tambah Pengeluaran
        </button>
      </div>

      <ExpensesTable rows={rows} />

      {adding && (
        <AddExpenseModal
          onAdd={e => setRows(prev => [e, ...prev])}
          onClose={() => setAdding(false)}
        />
      )}
    </div>
  )
}
