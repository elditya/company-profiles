import { memo } from 'react'
import { Badge, Button } from '../../../components/index.jsx'
import { MEDICAL_BRAND, MEDICAL_STATS } from '../services/medicalConstants.js'

export const MedicalHero = memo(({ onCTA }) => (
  <section style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    background: 'linear-gradient(135deg, #EFF6FF 0%, #E0F2FE 50%, #F0FDF4 100%)',
    padding: '100px clamp(16px,5vw,60px) 60px',
    position: 'relative', overflow: 'hidden',
  }}>
    {/* decorative blobs */}
    <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', bottom: -80, left: -80, width: 400, height: 400, background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: 60, alignItems: 'center', width: '100%' }}>
      {/* LEFT */}
      <div>
        <Badge bg='#DBEAFE' color='#1D4ED8'>🏥 Terpercaya Sejak {MEDICAL_BRAND.since}</Badge>
        <h1 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, color: '#0F172A', lineHeight: 1.1, margin: '20px 0 16px' }}>
          Kesehatan Anda,<br />
          <span style={{ color: '#0EA5E9' }}>Prioritas Utama</span> Kami
        </h1>
        <p style={{ fontSize: 18, color: '#475569', lineHeight: 1.8, marginBottom: 32 }}>
          Perawatan profesional dengan dokter berpengalaman dan fasilitas modern berstandar internasional.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Button onClick={onCTA} style={{ padding: '16px 32px', boxShadow: '0 8px 24px rgba(14,165,233,0.4)' }}>
            📅 Buat Janji Sekarang
          </Button>
          <a href={`tel:${MEDICAL_BRAND.phone}`} style={{
            background: 'white', color: '#0F172A', border: '2px solid #E2E8F0',
            padding: '16px 28px', borderRadius: 50, textDecoration: 'none',
            fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8,
          }}>📞 {MEDICAL_BRAND.phone}</a>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 32, marginTop: 40, flexWrap: 'wrap' }}>
          {MEDICAL_STATS.map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#0EA5E9' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — visual */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 300, height: 360, background: 'linear-gradient(135deg,#DBEAFE,#E0F2FE)', borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110 }}>🏥</div>
          {[
            { label: '✅ Dokter Spesialis', top: 40,  left: -50 },
            { label: '⏰ Buka 24 Jam',      top: 290, left: 220 },
          ].map(b => (
            <div key={b.label} style={{
              position: 'absolute', top: b.top, left: b.left,
              background: 'white', borderRadius: 14, padding: '10px 16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap',
            }}>{b.label}</div>
          ))}
        </div>
      </div>
    </div>
  </section>
))
MedicalHero.displayName = 'MedicalHero'
