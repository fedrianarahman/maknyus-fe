import PosWorkspace from '@/components/pos/PosWorkspace'

export default function KasirPage() {
  // Keluar dari padding + scroll AppLayout.
  // overflow-hidden mencegah window scroll — PosWorkspace mengatur scroll-nya sendiri.
  return (
    <div className="-m-4 md:-m-6 overflow-hidden">
      <PosWorkspace />
    </div>
  )
}
