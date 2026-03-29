// services/medicalService.js
// Ganti fungsi ini dengan fetch() ke API real Anda

const DOCTORS = [
  { id: 1, name: 'dr. Ariana Putri, Sp.PD',   specialty: 'Penyakit Dalam',       exp: '15 Tahun', avatar: 'AP', available: true,  rating: 4.9 },
  { id: 2, name: 'dr. Budi Santoso, Sp.JP',    specialty: 'Jantung & Pembuluh',   exp: '12 Tahun', avatar: 'BS', available: true,  rating: 4.8 },
  { id: 3, name: 'dr. Citra Wulandari, Sp.A',  specialty: 'Anak & Pediatri',      exp: '10 Tahun', avatar: 'CW', available: false, rating: 4.9 },
  { id: 4, name: 'dr. Dimas Prasetyo, Sp.OG',  specialty: 'Kandungan & Ginekologi', exp: '8 Tahun', avatar: 'DP', available: true, rating: 4.7 },
]

const SERVICES = [
  { id: 1, icon: '🫀', title: 'Kardiologi',    desc: 'Pemeriksaan jantung komprehensif dengan teknologi terkini',     color: '#FEE2E2' },
  { id: 2, icon: '🧪', title: 'Laboratorium',  desc: 'Hasil lab akurat dalam 2 jam dengan standar internasional',     color: '#E0F2FE' },
  { id: 3, icon: '🩻', title: 'Radiologi',     desc: 'CT Scan, MRI, dan X-Ray dengan resolusi tinggi',               color: '#F0FDF4' },
  { id: 4, icon: '👶', title: 'Pediatri',      desc: 'Perawatan khusus tumbuh kembang anak usia 0–18 tahun',         color: '#FFF7ED' },
  { id: 5, icon: '🦷', title: 'Gigi & Mulut',  desc: 'Perawatan gigi estetika dan kesehatan mulut menyeluruh',       color: '#FAF5FF' },
  { id: 6, icon: '🧠', title: 'Neurologi',     desc: 'Diagnosis dan terapi gangguan saraf & otak',                   color: '#FFF1F2' },
]

const ARTICLES = [
  { id: 1, title: '5 Tips Menjaga Kesehatan Jantung di Usia 40+',     date: '12 Jan 2025', category: 'Kardiologi',     readTime: '5 menit' },
  { id: 2, title: 'Mengenal Gejala Diabetes dan Cara Pencegahannya',  date: '8 Jan 2025',  category: 'Penyakit Dalam', readTime: '7 menit' },
  { id: 3, title: 'Panduan MPASI Sehat untuk Bayi 6 Bulan',          date: '3 Jan 2025',  category: 'Pediatri',       readTime: '4 menit' },
]

const TESTIMONIALS = [
  { id: 1, name: 'Hendra Kusuma', text: 'Pelayanannya sangat profesional. Dokternya ramah dan ruangan sangat bersih. Sangat direkomendasikan!', rating: 5 },
  { id: 2, name: 'Siti Rahayu',   text: 'Proses booking mudah dan cepat. Lab hasilnya keluar dalam 2 jam sesuai janji. Terima kasih!',         rating: 5 },
  { id: 3, name: 'Agus Pratama',  text: 'Sudah 3 tahun jadi pasien setia. Kualitas dokter dan fasilitas terus meningkat.',                      rating: 5 },
]

// Simulasi async — ganti dengan fetch('/api/doctors') di production
const delay = (ms) => new Promise(res => setTimeout(res, ms))

export const medicalService = {
  getDoctors:      async () => { await delay(400); return DOCTORS },
  getServices:     async () => { await delay(200); return SERVICES },
  getArticles:     async () => { await delay(200); return ARTICLES },
  getTestimonials: async () => { await delay(200); return TESTIMONIALS },
}
