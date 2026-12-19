import { useState } from 'react'
import TransactionTabs, { type TabId } from './TransactionTabs'
import SalesTab from './SalesTab'
import ExpensesTab from './ExpensesTab'

export default function TransactionsPage() {
  const [tab, setTab] = useState<TabId>('penjualan')

  return (
    <div className="flex flex-col gap-5">
      {/* page header */}
      <div>
        <h1 className="text-lg font-bold text-neutral-900">Transaksi</h1>
        <p className="text-xs text-neutral-500">Kelola data penjualan dan pengeluaran.</p>
      </div>

      {/* tabs */}
      <TransactionTabs active={tab} onChange={setTab} />

      {/* tab content */}
      {tab === 'penjualan'   && <SalesTab />}
      {tab === 'pengeluaran' && <ExpensesTab />}
    </div>
  )
}
