const delay = (ms) => new Promise(res => setTimeout(res, ms))

const SERVICES = [
  { id: 1, icon: '🔧', name: 'Tune Up & Servis',          price: 'Mulai Rp 150.000', duration: '2–3 jam',  popular: true  },
  { id: 2, icon: '🛞', name: 'Ganti Ban & Balancing',     price: 'Mulai Rp 200.000', duration: '1 jam',    popular: false },
  { id: 3, icon: '🎨', name: 'Cat & Body Repair',         price: 'Mulai Rp 500.000', duration: '1–3 hari', popular: false },
  { id: 4, icon: '❄️', name: 'Service AC Mobil',          price: 'Mulai Rp 250.000', duration: '2 jam',    popular: true  },
  { id: 5, icon: '⚡', name: 'Kelistrikan & Elektronik',  price: 'Mulai Rp 100.000', duration: '1–4 jam',  popular: false },
  { id: 6, icon: '🚗', name: 'Spooring & Balancing',      price: 'Mulai Rp 180.000', duration: '2 jam',    popular: false },
]

const BEFORE_AFTER = [
  { id: 1, label: 'Cat Baret & Penyok',  before: 'Kerusakan parah baret dalam dan penyok pada pintu kanan',        after: 'Permukaan halus sempurna, cat matching 100% warna asli' },
  { id: 2, label: 'Mesin Overheat',      before: 'Mesin mati mendadak, suhu tinggi, asap dari kap mesin',          after: 'Suhu normal stabil, performa mesin kembali optimal' },
  { id: 3, label: 'Karat Body Bawah',    before: 'Karat menyebar di bagian kolong dan bawah pintu',                after: 'Anti-rust treatment, coating tahan 5 tahun' },
]

const PROMOS = [
  { id: 1, title: 'Tune Up + Ganti Oli',  original: 350000,  disc: 249000, badge: '28% OFF', until: '31 Jan 2025' },
  { id: 2, title: 'Paket Ganti Ban 4 Pcs', original: 1200000, disc: 899000, badge: '25% OFF', until: '28 Feb 2025' },
  { id: 3, title: 'Full Body Polish',      original: 600000,  disc: 399000, badge: '33% OFF', until: '15 Feb 2025' },
]

export const autoService = {
  getServices:    async () => { await delay(300); return SERVICES },
  getBeforeAfter: async () => { await delay(200); return BEFORE_AFTER },
  getPromos:      async () => { await delay(200); return PROMOS },
}
