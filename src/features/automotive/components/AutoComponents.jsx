import { memo, useState } from 'react'
import { LoadingSpinner } from '../../../components/index.jsx'
import { useAutoServices, useBeforeAfter, usePromos, useBookingWA, useScrollActive } from '../hooks/useAuto.js'
import { AUTO_BRAND, AUTO_STATS } from '../services/autoConstants.js'
import { fmt } from '../../../utils/format.js'

// ─── Pill ─────────────────────────────────────────────────────
const Pill = memo(({ children, bg = 'rgba(245,158,11,0.15)', color = '#F59E0B' }) => (
  <span style={{ background: bg, color, padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{children}</span>
))

// ─── Navbar ───────────────────────────────────────────────────
export const AutoNavbar = memo(({ onBook }) => {
  const scrolled = useScrollActive()
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(15,15,15,0.97)' : 'transparent',
      backdropFilter: 'blur(10px)',
      borderBottom: scrolled ? '1px solid #1F1F1F' : 'none',
      transition: 'all 0.3s', padding: '0 clamp(16px,5vw,60px)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg,#F59E0B,#EF4444)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🔧</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: 'white' }}>{AUTO_BRAND.name}</div>
            <div style={{ fontSize: 10, color: '#9CA3AF' }}>Bengkel Terpercaya</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {['Layanan', 'Portofolio', 'Promo'].map(n => (
            <button key={n} style={{ background: 'none', border: 'none', color: '#9CA3AF', padding: '8px 14px', cursor: 'pointer', fontSize: 14 }}>{n}</button>
          ))}
          <button onClick={() => onBook('Konsultasi')} style={{
            background: 'linear-gradient(135deg,#F59E0B,#EF4444)', color: 'white',
            border: 'none', padding: '10px 22px', borderRadius: 24, cursor: 'pointer', fontSize: 14, fontWeight: 700,
          }}>📞 Booking WA</button>
        </div>
      </div>
    </nav>
  )
})

// ─── Hero ─────────────────────────────────────────────────────
export const AutoHero = memo(({ onBook }) => (
  <section style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    background: 'linear-gradient(135deg,#0F0F0F 0%,#1A1A2E 100%)',
    padding: '100px clamp(16px,5vw,60px) 60px', position: 'relative', overflow: 'hidden',
  }}>
    <div style={{ position: 'absolute', top: '20%', right: '10%', fontSize: 300, opacity: 0.03, userSelect: 'none', pointerEvents: 'none' }}>🚗</div>
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 60, alignItems: 'center', width: '100%' }}>
      <div>
        <Pill>⚡ Teknisi Bersertifikat</Pill>
        <h1 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, color: 'white', lineHeight: 1.05, margin: '20px 0 16px' }}>
          Performa Mobil<br />
          <span style={{ background: 'linear-gradient(90deg,#F59E0B,#EF4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Maksimal</span>,<br />
          Tanpa Ribet
        </h1>
        <p style={{ fontSize: 17, color: '#9CA3AF', lineHeight: 1.8, marginBottom: 36 }}>
          Service cepat, teknisi berpengalaman, harga transparan. Kami jamin kepuasan atau uang kembali.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <button onClick={() => onBook('Service')} style={{
            background: 'linear-gradient(135deg,#F59E0B,#EF4444)', color: 'white',
            border: 'none', padding: '16px 32px', borderRadius: 50, cursor: 'pointer',
            fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(245,158,11,0.4)',
          }}>🔧 Booking Service Sekarang</button>
          <button style={{ background: 'transparent', color: 'white', border: '2px solid #374151', padding: '16px 28px', borderRadius: 50, cursor: 'pointer', fontSize: 16, fontWeight: 600 }}>
            Lihat Layanan
          </button>
        </div>
        <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
          {AUTO_STATS.map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#F59E0B' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: '#6B7280' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 340, height: 280, background: 'linear-gradient(135deg,#1F2937,#111827)', borderRadius: 24, border: '1px solid #374151', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, boxShadow: '0 24px 60px rgba(245,158,11,0.15)' }}>🚗</div>
      </div>
    </div>
  </section>
))

// ─── Services ─────────────────────────────────────────────────
export const AutoServices = memo(() => {
  const { data: services, loading } = useAutoServices()
  const bookWA = useBookingWA()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: '#111111' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#F59E0B', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Layanan Kami</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: 'white', margin: '8px 0' }}>Semua Kebutuhan Otomotif</h2>
        </div>
        {loading ? <LoadingSpinner text='Memuat layanan...' /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20 }}>
            {services?.map(s => (
              <div key={s.id} style={{ background: '#1A1A1A', borderRadius: 16, padding: 24, border: '1px solid #2A2A2A', cursor: 'pointer', transition: 'all 0.3s', position: 'relative' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#F59E0B'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                {s.popular && <div style={{ position: 'absolute', top: 16, right: 16 }}><Pill>Populer</Pill></div>}
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 16, color: 'white', marginBottom: 6 }}>{s.name}</h3>
                <div style={{ color: '#F59E0B', fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{s.price}</div>
                <div style={{ color: '#6B7280', fontSize: 13, marginBottom: 16 }}>⏱ {s.duration}</div>
                <button onClick={() => bookWA(s.name)} style={{ width: '100%', padding: '10px', background: 'transparent', border: '1px solid #374151', color: 'white', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
                  Booking via WhatsApp
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Before After ─────────────────────────────────────────────
export const AutoBeforeAfter = memo(() => {
  const { data: items, loading } = useBeforeAfter()
  const [idx, setIdx] = useState(0)
  if (loading || !items) return null
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: '#0F0F0F' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#F59E0B', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Portofolio</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: 'white', margin: '8px 0' }}>Hasil Nyata, Bisa Dilihat</h2>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 32 }}>
          {items.map((b, i) => (
            <button key={b.id} onClick={() => setIdx(i)} style={{
              padding: '10px 20px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
              background: idx === i ? 'linear-gradient(135deg,#F59E0B,#EF4444)' : '#1A1A1A',
              color: idx === i ? 'white' : '#9CA3AF',
            }}>{b.label}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[['SEBELUM', items[idx].before, '#2D1B1B', '#EF4444'], ['SESUDAH', items[idx].after, '#1B2D1B', '#22C55E']].map(([lbl, txt, bg, clr]) => (
            <div key={lbl} style={{ background: bg, padding: 32, borderRadius: 16 }}>
              <div style={{ color: clr, fontWeight: 800, fontSize: 13, letterSpacing: 2, marginBottom: 8 }}>{lbl}</div>
              <p style={{ color: '#D1D5DB', lineHeight: 1.7, margin: 0 }}>{txt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

// ─── Promos ───────────────────────────────────────────────────
export const AutoPromos = memo(() => {
  const { data: promos, loading } = usePromos()
  const bookWA = useBookingWA()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: '#111111' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#F59E0B', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>🔥 Promo Terbatas</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: 'white', margin: '8px 0' }}>Hemat Lebih Banyak</h2>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
            {promos?.map(p => (
              <div key={p.id} style={{ background: 'linear-gradient(135deg,#1A1A1A,#1F1A0F)', borderRadius: 20, padding: 28, border: '1px solid #3D3020' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 16 }}>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: 'white', margin: 0, flex: 1 }}>{p.title}</h3>
                  <Pill>{p.badge}</Pill>
                </div>
                <div style={{ color: '#6B7280', textDecoration: 'line-through', fontSize: 14, marginBottom: 4 }}>{fmt(p.original)}</div>
                <div style={{ fontSize: 26, fontWeight: 900, color: '#F59E0B', marginBottom: 8 }}>{fmt(p.disc)}</div>
                <div style={{ color: '#6B7280', fontSize: 13, marginBottom: 20 }}>Berlaku hingga {p.until}</div>
                <button onClick={() => bookWA(p.title)} style={{ width: '100%', padding: '12px', background: 'linear-gradient(135deg,#F59E0B,#EF4444)', color: 'white', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 14 }}>
                  Klaim Promo
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Footer ───────────────────────────────────────────────────
export const AutoFooter = memo(() => (
  <footer style={{ background: '#080808', padding: '32px clamp(16px,5vw,60px)', textAlign: 'center' }}>
    <div style={{ color: '#F59E0B', fontWeight: 800, fontSize: 18, marginBottom: 8 }}>🔧 {AUTO_BRAND.name}</div>
    <p style={{ color: '#6B7280', fontSize: 14 }}>Buka Setiap Hari 08:00 – 20:00 | {AUTO_BRAND.phone}</p>
    <p style={{ color: '#374151', fontSize: 12, marginTop: 12 }}>© 2025 {AUTO_BRAND.name}. All rights reserved.</p>
  </footer>
))
