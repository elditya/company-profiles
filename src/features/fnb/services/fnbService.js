const delay = (ms) => new Promise(res => setTimeout(res, ms))

const MENUS = [
  { id: 1, category: 'Paket',    name: 'Paket Nasi Kotak Premium', price: 45000,  minOrder: 50,  emoji: '🍱', popular: true,  desc: 'Nasi putih, ayam/daging, sayur, kerupuk, sambal' },
  { id: 2, category: 'Paket',    name: 'Paket Prasmanan Lengkap',  price: 85000,  minOrder: 100, emoji: '🍽️', popular: true,  desc: 'Full buffet 10 menu + pelayan + set up meja' },
  { id: 3, category: 'Makanan',  name: 'Rendang Sapi Minang',      price: 38000,  minOrder: 30,  emoji: '🥘', popular: false, desc: 'Rendang otentik bumbu asli Padang, rempah kaya' },
  { id: 4, category: 'Makanan',  name: 'Ayam Bakar Taliwang',      price: 32000,  minOrder: 30,  emoji: '🍗', popular: false, desc: 'Ayam bakar pedas khas Lombok, aroma bakaran sempurna' },
  { id: 5, category: 'Snack',    name: 'Snack Box Mini (5 Pcs)',   price: 25000,  minOrder: 50,  emoji: '🧁', popular: false, desc: 'Campuran kue tradisional: lemper, risoles, pastel' },
  { id: 6, category: 'Minuman',  name: 'Paket Minuman Rias',       price: 12000,  minOrder: 50,  emoji: '🍹', popular: false, desc: 'Es teh, jus buah, atau air mineral premium per pax' },
]

const TESTIMONIALS = [
  { id: 1, name: 'Rini Permatasari', event: 'Pernikahan 500 tamu',    text: 'Makanan enak banget! Semua tamu suka dan selalu nambah. Pelayanan tim juga sangat profesional.', rating: 5 },
  { id: 2, name: 'PT. Maju Bersama', event: 'Gathering Karyawan',     text: 'Sudah 3 kali pakai Dapur Nusantara untuk acara kantor. Konsisten enak dan tepat waktu!',         rating: 5 },
  { id: 3, name: 'Budi & Keluarga',  event: 'Syukuran Rumah Baru',   text: 'Harga terjangkau tapi kualitas premium. Rendangnya juara! Pasti pesan lagi bulan depan.',          rating: 5 },
]

const GALLERY = ['🍱', '🥘', '🍗', '🧁', '🍽️', '🎂']

export const fnbService = {
  getMenus:        async () => { await delay(300); return MENUS },
  getTestimonials: async () => { await delay(200); return TESTIMONIALS },
  getGallery:      async () => { await delay(100); return GALLERY },
  getCategories:   () => ['Semua', 'Paket', 'Makanan', 'Snack', 'Minuman'],
}
