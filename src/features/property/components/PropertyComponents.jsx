import { memo, useState } from 'react'
import { LoadingSpinner } from '../../../components/index.jsx'
import { useListingFilter, useAgents, useScrollActive } from '../hooks/useProperty.js'
import { fmt } from '../../../utils/format.js'

const PROPERTY_BRAND = { name: 'Graha Prima Properti', phone: '+62 21 5555 7777' }
const PROPERTY_STATS = [['500+','Listing Aktif'],['200+','Transaksi/Tahun'],['15+','Agen'],['4.9★','Kepuasan']]
const BADGE_COLORS = { Hot: ['#FEE2E2','#B91C1C'], Baru: ['#DCFCE7','#15803D'], SHM: ['#EDE9FE','#6D28D9'], Eksklusif: ['#FEF3C7','#B45309'] }

// ─── Navbar ───────────────────────────────────────────────────
export const PropertyNavbar = memo(() => {
  const scrolled = useScrollActive()
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent', backdropFilter: scrolled ? 'blur(10px)' : 'none', boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.3s', padding: '0 clamp(16px,5vw,60px)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        <div style={{ fontWeight: 900, fontSize: 17, color: '#1E3A5F' }}>🏡 {PROPERTY_BRAND.name}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {['Listing', 'Tentang', 'Artikel'].map(n => (
            <button key={n} style={{ background: 'none', border: 'none', color: '#374151', padding: '8px 14px', cursor: 'pointer', fontSize: 14 }}>{n}</button>
          ))}
          <button style={{ background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: 'white', border: 'none', padding: '10px 22px', borderRadius: 24, cursor: 'pointer', fontSize: 14, fontWeight: 700 }}>🔍 Lihat Properti</button>
        </div>
      </div>
    </nav>
  )
})

// ─── Hero ─────────────────────────────────────────────────────
export const PropertyHero = memo(() => (
  <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(160deg,#1E3A5F 0%,#1E40AF 60%,#2D6A4F 100%)', padding: '100px clamp(16px,5vw,60px) 60px', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%,rgba(255,255,255,0.05) 0%,transparent 60%),radial-gradient(circle at 80% 20%,rgba(255,255,255,0.05) 0%,transparent 60%)' }} />
    <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative' }}>
      <div style={{ maxWidth: 700 }}>
        <span style={{ background: 'rgba(255,255,255,0.15)', color: 'white', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>🏆 #1 Agen Properti Terpercaya</span>
        <h1 style={{ fontSize: 'clamp(32px,5vw,64px)', fontWeight: 900, color: 'white', lineHeight: 1.05, margin: '20px 0 16px' }}>
          Temukan Hunian<br /><span style={{ color: '#FCD34D' }}>Impian Anda</span>
        </h1>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, marginBottom: 36 }}>
          Properti terbaik dengan lokasi strategis dan harga kompetitif. 500+ listing terpercaya di Jabodetabek.
        </p>
        <div style={{ background: 'rgba(255,255,255,0.97)', borderRadius: 16, padding: 16, display: 'flex', gap: 12, flexWrap: 'wrap', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
          <input placeholder='🔍 Cari lokasi, nama proyek...' style={{ flex: 1, minWidth: 180, border: '2px solid #E2E8F0', borderRadius: 10, padding: '12px 16px', fontSize: 15, outline: 'none', fontFamily: 'inherit' }} />
          <button style={{ background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>Cari</button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
        {PROPERTY_STATS.map(([v,l]) => (
          <div key={l}>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#FCD34D' }}>{v}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
))

// ─── Listings ─────────────────────────────────────────────────
export const PropertyListings = memo(({ onContact }) => {
  const { filtered, loading, type, setType, types } = useListingFilter()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: '#F8FAFC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span style={{ color: '#1D4ED8', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Properti Pilihan</span>
            <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#0F172A', margin: '4px 0 0' }}>Listing Terbaru</h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {types.map(t => (
              <button key={t} onClick={() => setType(t)} style={{ padding: '8px 18px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, background: type === t ? '#1D4ED8' : 'white', color: type === t ? 'white' : '#374151', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>{t}</button>
            ))}
          </div>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 24 }}>
            {filtered.map(p => {
              const bc = p.badge ? BADGE_COLORS[p.badge] : null
              return (
                <div key={p.id} style={{ background: 'white', borderRadius: 20, overflow: 'hidden', border: '1px solid #F1F5F9', transition: 'all 0.3s', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.12)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)' }}
                >
                  <div style={{ height: 180, background: 'linear-gradient(135deg,#1E3A5F,#2D6A4F)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, position: 'relative' }}>
                    {p.img}
                    {bc && <div style={{ position: 'absolute', top: 12, left: 12, background: bc[0], color: bc[1], padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{p.badge}</div>}
                    <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.6)', color: 'white', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{p.type}</div>
                  </div>
                  <div style={{ padding: 20 }}>
                    <h3 style={{ fontWeight: 700, fontSize: 16, color: '#0F172A', marginBottom: 4 }}>{p.title}</h3>
                    <div style={{ color: '#64748B', fontSize: 13, marginBottom: 10 }}>📍 {p.loc}</div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: '#1E40AF', marginBottom: 10 }}>{fmt(p.price, true)}</div>
                    <div style={{ display: 'flex', gap: 14, color: '#6B7280', fontSize: 13, marginBottom: 16 }}>
                      {p.bed > 0 && <span>🛏 {p.bed} KT</span>}
                      {p.bath > 0 && <span>🚿 {p.bath} KM</span>}
                      <span>📐 {p.luas} m²</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => onContact(p)} style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: 'white', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>Hubungi Agen</button>
                      <button style={{ padding: '10px 14px', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, cursor: 'pointer', fontSize: 16 }}>🔖</button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Agents ───────────────────────────────────────────────────
export const PropertyAgents = memo(() => {
  const { data: agents, loading } = useAgents()
  if (loading) return null
  return (
    <section style={{ padding: '60px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, textAlign: 'center', marginBottom: 32, color: '#0F172A' }}>Tim Agen Kami</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
          {agents?.map(a => (
            <div key={a.id} style={{ background: '#F8FAFC', borderRadius: 20, padding: 28, display: 'flex', gap: 20, alignItems: 'center', border: '1px solid #E2E8F0' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18, flexShrink: 0 }}>{a.avatar}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{a.name}</div>
                <div style={{ color: '#1D4ED8', fontSize: 13, marginBottom: 4 }}>📍 {a.specialty}</div>
                <div style={{ color: '#6B7280', fontSize: 13 }}>⏱ {a.exp} · {a.deals} transaksi</div>
                <button style={{ marginTop: 10, padding: '8px 16px', background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: 'white', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>Hubungi</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

// ─── Contact Modal ────────────────────────────────────────────
export const PropertyModal = memo(({ selected, onClose }) => {
  if (!selected) return null
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: 24, padding: 32, maxWidth: 420, width: '100%', boxShadow: '0 24px 60px rgba(0,0,0,0.2)' }} onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: 56, textAlign: 'center', marginBottom: 12 }}>{selected.img}</div>
        <h3 style={{ fontWeight: 700, textAlign: 'center', color: '#0F172A', marginBottom: 4 }}>{selected.title}</h3>
        <p style={{ textAlign: 'center', color: '#1D4ED8', fontWeight: 900, fontSize: 20, marginBottom: 20 }}>{fmt(selected.price, true)}</p>
        <div style={{ display: 'grid', gap: 10 }}>
          <button style={{ padding: '14px', background: '#25D366', color: 'white', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>💬 Chat WhatsApp</button>
          <button style={{ padding: '14px', background: 'linear-gradient(135deg,#1D4ED8,#1E40AF)', color: 'white', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15 }}>📞 Telepon Agen</button>
          <button onClick={onClose} style={{ padding: '12px', background: '#F8FAFC', color: '#374151', border: '1px solid #E2E8F0', borderRadius: 12, cursor: 'pointer', fontWeight: 600 }}>Tutup</button>
        </div>
      </div>
    </div>
  )
})

// ─── Footer ───────────────────────────────────────────────────
export const PropertyFooter = memo(() => (
  <footer style={{ background: '#1E3A5F', color: 'white', padding: '32px clamp(16px,5vw,60px)', textAlign: 'center' }}>
    <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>🏡 {PROPERTY_BRAND.name}</div>
    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>{PROPERTY_BRAND.phone} | info@grahaprima.id</p>
    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginTop: 12 }}>© 2025 {PROPERTY_BRAND.name}. Hak Cipta Dilindungi.</p>
  </footer>
))
