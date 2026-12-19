import { useState } from 'react'
import type { SaleTransaction, PaymentStatus } from '@/types/transactions'
import { MOCK_SALES } from '@/data/mockTransactions'
import { printReceiptPdf } from '@/lib/printReceiptPdf'
import SalesTable from './SalesTable'
import OrderDetailModal from './OrderDetailModal'
import EditOrderModal from './EditOrderModal'

export default function SalesTab() {
  const [rows, setRows]           = useState<SaleTransaction[]>(MOCK_SALES)
  const [viewing, setViewing]     = useState<SaleTransaction | null>(null)
  const [editing, setEditing]     = useState<SaleTransaction | null>(null)

  function handleSave(id: string, status: PaymentStatus, tableNo: string) {
    setRows(prev => prev.map(r => r.id === id ? { ...r, status, tableNo } : r))
  }

  return (
    <div className="flex flex-col gap-4">
      <SalesTable
        rows={rows}
        onView={setViewing}
        onEdit={setEditing}
        onPrint={printReceiptPdf}
        onSave={handleSave}
      />

      {viewing && (
        <OrderDetailModal tx={viewing} onClose={() => setViewing(null)} />
      )}

      {editing && (
        <EditOrderModal
          tx={editing}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}
