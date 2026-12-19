import type { MenuItem } from '@/types/pos'

const ph = (seed: string) =>
  `https://api.dicebear.com/9.x/icons/svg?seed=${seed}&backgroundColor=ffedd5&icon=food`

export const MOCK_MENU: MenuItem[] = [
  // ── Bakso (12 items — enough to test pagination) ─────────────────────────
  { id: 'bk-01', name: 'Baso Urat',          price: 20000, variant: 'Bakso',       photo: '/assets/menu/baso/1.jpg' },
  { id: 'bk-02', name: 'Baso Kecil',         price: 15000, variant: 'Bakso',       photo: ph('baso-kecil') },
  { id: 'bk-03', name: 'Baso Besar',         price: 22000, variant: 'Bakso',       photo: ph('baso-besar') },
  { id: 'bk-04', name: 'Baso Gepeng',        price: 18000, variant: 'Bakso',       photo: ph('baso-gepeng') },
  { id: 'bk-05', name: 'Baso Isi Daging',    price: 25000, variant: 'Bakso',       photo: ph('baso-isi') },
  { id: 'bk-06', name: 'Baso Super',         price: 28000, variant: 'Bakso',       photo: ph('baso-super') },
  { id: 'bk-07', name: 'Baso Tulang Iga',    price: 30000, variant: 'Bakso',       photo: ph('baso-iga') },
  { id: 'bk-08', name: 'Baso Super+Tulang',  price: 35000, variant: 'Bakso',       photo: ph('baso-super-iga') },
  { id: 'bk-09', name: 'Baso Campur',        price: 27000, variant: 'Bakso',       photo: ph('baso-campur') },
  { id: 'bk-10', name: 'Baso Jumbo',         price: 32000, variant: 'Bakso',       photo: ph('baso-jumbo') },
  { id: 'bk-11', name: 'Baso Keju',          price: 26000, variant: 'Bakso',       photo: ph('baso-keju') },
  { id: 'bk-12', name: 'Baso Pedas',         price: 23000, variant: 'Bakso',       photo: ph('baso-pedas') },

  // ── Bakso Aci ─────────────────────────────────────────────────────────────
  { id: 'ba-01', name: 'Bakso Aci Original', price: 15000, variant: 'Bakso Aci',   photo: ph('baci-ori') },
  { id: 'ba-02', name: 'Bakso Aci Pedas',    price: 16000, variant: 'Bakso Aci',   photo: ph('baci-pedas') },
  { id: 'ba-03', name: 'Bakso Aci Keju',     price: 17000, variant: 'Bakso Aci',   photo: ph('baci-keju') },
  { id: 'ba-04', name: 'Bakso Aci Frozen',   price: 20000, variant: 'Bakso Aci',   photo: ph('baci-frozen') },
  { id: 'ba-05', name: 'Bakso Aci Jumbo',    price: 22000, variant: 'Bakso Aci',   photo: ph('baci-jumbo') },

  // ── Bakmi ─────────────────────────────────────────────────────────────────
  { id: 'bm-01', name: 'Bakmi Ayam',         price: 18000, variant: 'Bakmi',       photo: ph('bakmi-ayam') },
  { id: 'bm-02', name: 'Bakmi Sapi',         price: 20000, variant: 'Bakmi',       photo: ph('bakmi-sapi') },
  { id: 'bm-03', name: 'Bakmi Goreng',       price: 19000, variant: 'Bakmi',       photo: ph('bakmi-goreng') },
  { id: 'bm-04', name: 'Bakmi Rebus',        price: 17000, variant: 'Bakmi',       photo: ph('bakmi-rebus') },
  { id: 'bm-05', name: 'Bakmi Spesial',      price: 25000, variant: 'Bakmi',       photo: ph('bakmi-spesial') },

  // ── Seblak ────────────────────────────────────────────────────────────────
  { id: 'sb-01', name: 'Seblak Original',    price: 14000, variant: 'Seblak',      photo: ph('seblak-ori') },
  { id: 'sb-02', name: 'Seblak Ceker',       price: 16000, variant: 'Seblak',      photo: ph('seblak-ceker') },
  { id: 'sb-03', name: 'Seblak Seafood',     price: 20000, variant: 'Seblak',      photo: ph('seblak-seafood') },
  { id: 'sb-04', name: 'Seblak Kimchi',      price: 18000, variant: 'Seblak',      photo: ph('seblak-kimchi') },

  // ── SOP & Soto ────────────────────────────────────────────────────────────
  { id: 'ss-01', name: 'Sop Ayam',           price: 18000, variant: 'SOP & Soto',  photo: ph('sop-ayam') },
  { id: 'ss-02', name: 'Soto Betawi',        price: 22000, variant: 'SOP & Soto',  photo: ph('soto-betawi') },
  { id: 'ss-03', name: 'Soto Ayam',          price: 18000, variant: 'SOP & Soto',  photo: ph('soto-ayam') },
  { id: 'ss-04', name: 'Sop Buntut',         price: 35000, variant: 'SOP & Soto',  photo: ph('sop-buntut') },

  // ── Mie & Kwetiau ─────────────────────────────────────────────────────────
  { id: 'mk-01', name: 'Mie Yamin',          price: 15000, variant: 'Mie & Kwetiau', photo: ph('mie-yamin') },
  { id: 'mk-02', name: 'Kwetiau Siram',      price: 20000, variant: 'Mie & Kwetiau', photo: ph('kwetiau-siram') },
  { id: 'mk-03', name: 'Kwetiau Goreng',     price: 18000, variant: 'Mie & Kwetiau', photo: ph('kwetiau-goreng') },
  { id: 'mk-04', name: 'Mie Goreng Spesial', price: 22000, variant: 'Mie & Kwetiau', photo: ph('mie-goreng') },
]

export const VOUCHERS = [
  { code: 'HEMAT10', type: 'percent' as const, value: 10, label: 'Diskon 10%' },
  { code: 'BAKSO5K', type: 'flat'    as const, value: 5000, label: 'Potongan Rp 5.000' },
]
