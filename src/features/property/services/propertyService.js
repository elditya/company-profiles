const delay = (ms) => new Promise(res => setTimeout(res, ms))

const LISTINGS = [
  { id: 1, title: 'Villa Mewah Serpong',       type: 'Villa',     loc: 'Serpong, Tangerang',        price: 4500000000, bed: 5, bath: 4, luas: 320, badge: 'Hot',       img: '🏡' },
  { id: 2, title: 'Apartemen Grand View',       type: 'Apartemen', loc: 'Sudirman, Jakarta',         price: 1800000000, bed: 2, bath: 2, luas: 78,  badge: 'Baru',      img: '🏢' },
  { id: 3, title: 'Rumah Cluster Premium',      type: 'Rumah',     loc: 'BSD City, Tangerang',       price: 2200000000, bed: 4, bath: 3, luas: 180, badge: null,        img: '🏠' },
  { id: 4, title: 'Ruko Strategis Kelapa Gading', type: 'Ruko',   loc: 'Kelapa Gading, Jakarta',    price: 3800000000, bed: 0, bath: 2, luas: 240, badge: null,        img: '🏪' },
  { id: 5, title: 'Kavling SHM Bogor',          type: 'Tanah',     loc: 'Bogor Selatan, Bogor',      price: 850000000,  bed: 0, bath: 0, luas: 500, badge: 'SHM',       img: '🌿' },
  { id: 6, title: 'Penthouse Kemang',           type: 'Apartemen', loc: 'Kemang, Jakarta Selatan',   price: 8500000000, bed: 4, bath: 4, luas: 420, badge: 'Eksklusif', img: '🌆' },
]

const AGENTS = [
  { id: 1, name: 'Rina Wahyuni',  specialty: 'Jakarta & Sekitar', exp: '8 Tahun',  deals: 142, avatar: 'RW' },
  { id: 2, name: 'Toni Gunawan',  specialty: 'Tangerang & BSD',   exp: '6 Tahun',  deals: 98,  avatar: 'TG' },
]

const TYPES = ['Semua', 'Rumah', 'Apartemen', 'Villa', 'Ruko', 'Tanah']

export const propertyService = {
  getListings: async () => { await delay(400); return LISTINGS },
  getAgents:   async () => { await delay(200); return AGENTS },
  getTypes:    () => TYPES,
}
