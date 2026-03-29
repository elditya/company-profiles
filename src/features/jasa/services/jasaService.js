const delay = (ms) => new Promise(res => setTimeout(res, ms))

const SERVICES = [
  { id: 1, icon: '📱', title: 'Digital Marketing',   desc: 'SEO, Social Media, Google Ads, dan strategi konten yang menghasilkan leads nyata.',    tags: ['SEO', 'Meta Ads', 'Google Ads'] },
  { id: 2, icon: '🎨', title: 'Branding & Identity',  desc: 'Logo, brand guideline, dan identitas visual yang kuat dan berkesan.',                  tags: ['Logo', 'Brand Book', 'Visual Identity'] },
  { id: 3, icon: '💻', title: 'Web Development',      desc: 'Website company profile, landing page, dan web app berbasis React & Next.js.',         tags: ['React', 'Next.js', 'WordPress'] },
  { id: 4, icon: '📊', title: 'Business Consulting',  desc: 'Strategi bisnis, market research, dan perencanaan pertumbuhan terstruktur.',            tags: ['Strategy', 'Research', 'Growth'] },
  { id: 5, icon: '🎬', title: 'Video Production',     desc: 'Iklan produk, company profile video, dan konten sosial media berkualitas tinggi.',      tags: ['Motion', 'Iklan', 'Reels'] },
  { id: 6, icon: '📧', title: 'Email Marketing',      desc: 'Copywriting, automation, dan kampanye email yang meningkatkan retensi pelanggan.',      tags: ['Mailchimp', 'Automation', 'CRM'] },
]

const CASE_STUDIES = [
  { id: 1, client: 'TechStart ID',        industry: 'Teknologi',  result: '+340% Leads',   duration: '3 Bulan', service: 'Digital Marketing', color: '#EDE9FE' },
  { id: 2, client: 'Restoran Nusantara',  industry: 'F&B',        result: '+180% Revenue',  duration: '6 Bulan', service: 'Branding + Web',    color: '#FEF3C7' },
  { id: 3, client: 'Klinik Sehat',        industry: 'Healthcare', result: '+250% Booking',  duration: '4 Bulan', service: 'Web + SEO',         color: '#DCFCE7' },
]

const TESTIMONIALS = [
  { id: 1, name: 'Ahmad Reza',    role: 'CEO, TechStart ID',           text: 'Nexus benar-benar mengubah digital presence kami. Leads naik drastis dalam 3 bulan!', avatar: 'AR' },
  { id: 2, name: 'Dewi Santika',  role: 'Owner, Restoran Nusantara',   text: 'Brand kami jadi lebih dikenal setelah rebranding bersama Nexus. Revenue ikut naik!',  avatar: 'DS' },
  { id: 3, name: 'Dr. Hendra',   role: 'Direktur, Klinik Sehat',      text: 'Website baru kami jauh lebih profesional dan booking online meningkat 250%!',         avatar: 'DH' },
]

const PROCESS = [
  { step: '01', title: 'Discovery',  desc: 'Analisis bisnis, goals, dan pain points Anda' },
  { step: '02', title: 'Strategy',   desc: 'Rancang solusi dan roadmap yang terukur' },
  { step: '03', title: 'Execution',  desc: 'Implementasi dengan standar kualitas tinggi' },
  { step: '04', title: 'Grow',       desc: 'Pantau, optimasi, dan scale bersama' },
]

export const jasaService = {
  getServices:     async () => { await delay(300); return SERVICES },
  getCaseStudies:  async () => { await delay(200); return CASE_STUDIES },
  getTestimonials: async () => { await delay(200); return TESTIMONIALS },
  getProcess:      () => PROCESS,
}
