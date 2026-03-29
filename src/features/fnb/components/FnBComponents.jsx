import { memo, useState } from 'react'
import { StarRating, LoadingSpinner } from '../../../components/index.jsx'
import { useMenuFilter, useFnBTestimonials, useGallery, useScrollActive } from '../hooks/useFnB.js'
import { FNB_BRAND, FNB_STATS } from '../services/fnbConstants.js'
import { fmt } from '../../../utils/format.js'

// ─── Navbar ───────────────────────────────────────────────────
export const FnBNavbar = memo(() => {
  const scrolled = useScrollActive()
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.08)' : 'none',
      transition: 'all 0.3s', padding: '0 clamp(16px,5vw,60px)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        <div style={{ fontWeight: 900, fontSize: 18, color: '#92400E' }}>🍽️ {FNB_BRAND.name}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {['Menu', 'Galeri', 'Testimoni'].map(n => (
            <button key={n} style={{ background: 'none', border: 'none', color: '#78350F', padding: '8px 14px', cursor: 'pointer', fontSize: 14 }}>{n}</button>
          ))}
          <button style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)', color: 'white', border: 'none', padding: '10px 22px', borderRadius: 24, cursor: 'pointer', fontSize: 14, fontWeight: 700 }}>
            🛒 Pesan Sekarang
          </button>
        </div>
      </div>
    </nav>
  )
})

// ─── Hero ─────────────────────────────────────────────────────
export const FnBHero = memo(() => {
  const { data: gallery } = useGallery()
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      background: 'linear-gradient(135deg,#FFFBEB 0%,#FEF3C7 50%,#FDE68A 100%)',
      padding: '100px clamp(16px,5vw,60px) 60px', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'linear-gradient(135deg,#FDE68A,#FCD34D)', clipPath: 'polygon(20% 0,100% 0,100% 100%,0% 100%)', opacity: 0.4 }} />
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 60, alignItems: 'center', width: '100%', position: 'relative' }}>
        <div>
          <span style={{ background: '#D97706', color: 'white', padding: '4px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>👨‍🍳 Catering Terpercaya</span>
          <h1 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, color: '#78350F', lineHeight: 1.05, margin: '20px 0 16px' }}>
            Rasa yang Bikin<br /><span style={{ color: '#D97706' }}>Balik Lagi</span> 🍽️
          </h1>
          <p style={{ fontSize: 18, color: '#92400E', lineHeight: 1.8, marginBottom: 32 }}>
            Catering & makanan berkualitas untuk setiap momen spesial. Dari 50 hingga 5.000 porsi, kami siap melayani!
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)', color: 'white', border: 'none', padding: '16px 32px', borderRadius: 50, cursor: 'pointer', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(245,158,11,0.4)' }}>
              🛒 Pesan Sekarang
            </button>
            <a href={`tel:${FNB_BRAND.phone}`} style={{ background: 'white', color: '#78350F', border: '2px solid #FDE68A', padding: '16px 28px', borderRadius: 50, textDecoration: 'none', fontSize: 16, fontWeight: 600 }}>
              📞 Hubungi Kami
            </a>
          </div>
          <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
            {FNB_STATS.map(s => (
              <div key={s.label}>
                <div style={{ fontSize: 22, fontWeight: 900, color: '#D97706' }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#A16207' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {(gallery || ['🍱','🥘','🍗','🧁','🍽️','🎂']).map((e, i) => (
            <div key={i} style={{ background: 'white', borderRadius: 20, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', transform: i % 2 === 0 ? 'rotate(-2deg)' : 'rotate(2deg)' }}>{e}</div>
          ))}
        </div>
      </div>
    </section>
  )
})

// ─── Menu ─────────────────────────────────────────────────────
export const FnBMenu = memo(() => {
  const { filtered, loading, category, setCategory, categories } = useMenuFilter()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: '#FFFBEB' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#D97706', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Menu & Paket</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#78350F', margin: '8px 0' }}>Pilihan Menu Lezat</h2>
        </div>
        {/* Filter */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)} style={{ padding: '10px 20px', borderRadius: 50, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, background: category === c ? '#D97706' : '#FFF7ED', color: category === c ? 'white' : '#92400E', transition: 'all 0.2s' }}>{c}</button>
          ))}
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
            {filtered.map(m => (
              <div key={m.id} style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #FEF3C7', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)' }}
              >
                <div style={{ background: 'linear-gradient(135deg,#FEF3C7,#FDE68A)', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, position: 'relative' }}>
                  {m.emoji}
                  {m.popular && <div style={{ position: 'absolute', top: 12, right: 12, background: '#D97706', color: 'white', padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>🔥 Favorit</div>}
                </div>
                <div style={{ padding: 20 }}>
                  <span style={{ background: '#FEF3C7', color: '#92400E', padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{m.category}</span>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: '#1F2937', margin: '10px 0 6px' }}>{m.name}</h3>
                  <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>{m.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 18, color: '#D97706' }}>{fmt(m.price)}</div>
                      <div style={{ color: '#9CA3AF', fontSize: 12 }}>Min. {m.minOrder} pcs</div>
                    </div>
                    <button style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>Pesan</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Testimonials ─────────────────────────────────────────────
export const FnBTestimonials = memo(() => {
  const { data: testimonials, loading } = useFnBTestimonials()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#1F2937' }}>Kata Pelanggan Kami</h2>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
            {testimonials?.map(t => (
              <div key={t.id} style={{ background: '#FFFBEB', borderRadius: 20, padding: 28, border: '1px solid #FDE68A' }}>
                <StarRating rating={t.rating} />
                <p style={{ color: '#374151', lineHeight: 1.8, margin: '12px 0 16px', fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ borderTop: '1px solid #FDE68A', paddingTop: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: '#D97706', fontSize: 13 }}>📌 {t.event}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Order Form ───────────────────────────────────────────────
export const FnBOrderForm = memo(() => {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', phone: '', date: '', pax: '' })
  const [done, setDone] = useState(false)
  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const inp = { width: '100%', padding: '12px 16px', border: '2px solid #FDE68A', borderRadius: 12, fontSize: 15, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', background: '#FFFBEB' }
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'linear-gradient(135deg,#FEF3C7,#FDE68A)' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#78350F', marginBottom: 8 }}>🛒 Form Pemesanan</h2>
          <p style={{ color: '#92400E' }}>Isi data di bawah, kami hubungi dalam 1 jam</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
            {[1,2,3].map(s => (
              <div key={s} style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, background: step >= s ? '#D97706' : 'white', color: step >= s ? 'white' : '#9CA3AF', boxShadow: step === s ? '0 4px 12px rgba(217,119,6,0.4)' : 'none' }}>{s}</div>
            ))}
          </div>
        </div>
        <div style={{ background: 'white', borderRadius: 24, padding: 32, boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
          {done ? (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ fontSize: 56 }}>🎉</div>
              <h3 style={{ color: '#D97706', marginTop: 12 }}>Pesanan Dikirim!</h3>
              <p style={{ color: '#6B7280' }}>Tim kami akan menghubungi Anda segera.</p>
            </div>
          ) : step === 1 ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <h3 style={{ fontWeight: 700, color: '#1F2937', margin: '0 0 8px' }}>Data Pemesan</h3>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14 }}>Nama Lengkap</label><input name='name' value={form.name} onChange={change} placeholder='Nama Anda' style={inp} /></div>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14 }}>Nomor HP/WA</label><input name='phone' value={form.phone} onChange={change} placeholder='+62 8xx xxxx xxxx' style={inp} /></div>
              <button onClick={() => setStep(2)} style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)', color: 'white', border: 'none', padding: '14px', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>Lanjut →</button>
            </div>
          ) : step === 2 ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <h3 style={{ fontWeight: 700, color: '#1F2937', margin: '0 0 8px' }}>Detail Pesanan</h3>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14 }}>Tanggal Acara</label><input name='date' type='date' value={form.date} onChange={change} style={inp} /></div>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14 }}>Jumlah Porsi</label><input name='pax' type='number' value={form.pax} onChange={change} placeholder='50' style={inp} /></div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: '#FFF7ED', color: '#92400E', border: '1px solid #FDE68A', padding: '14px', borderRadius: 12, cursor: 'pointer', fontWeight: 600 }}>← Kembali</button>
                <button onClick={() => setStep(3)} style={{ flex: 2, background: 'linear-gradient(135deg,#F59E0B,#D97706)', color: 'white', border: 'none', padding: '14px', borderRadius: 12, cursor: 'pointer', fontWeight: 700 }}>Lanjut →</button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 16 }}>
              <h3 style={{ fontWeight: 700, color: '#1F2937', margin: '0 0 8px' }}>✅ Konfirmasi</h3>
              {[['Nama', form.name||'—'],['Telepon', form.phone||'—'],['Tanggal', form.date||'—'],['Porsi', form.pax ? form.pax+' porsi' : '—']].map(([l,v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #FEF3C7' }}>
                  <span style={{ color: '#9CA3AF', fontSize: 14 }}>{l}</span>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, background: '#FFF7ED', color: '#92400E', border: '1px solid #FDE68A', padding: '14px', borderRadius: 12, cursor: 'pointer', fontWeight: 600 }}>← Edit</button>
                <button onClick={() => setDone(true)} style={{ flex: 2, background: 'linear-gradient(135deg,#F59E0B,#D97706)', color: 'white', border: 'none', padding: '14px', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>🎉 Konfirmasi</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
})

// ─── Footer ───────────────────────────────────────────────────
export const FnBFooter = memo(() => (
  <footer style={{ background: '#78350F', color: 'white', padding: '32px clamp(16px,5vw,60px)', textAlign: 'center' }}>
    <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>🍽️ {FNB_BRAND.name}</div>
    <p style={{ color: '#FDE68A', fontSize: 14 }}>Melayani 50–5.000 porsi | {FNB_BRAND.phone}</p>
    <p style={{ color: '#92400E', fontSize: 12, marginTop: 12 }}>© 2025 {FNB_BRAND.name}. Semua Hak Dilindungi.</p>
  </footer>
))
