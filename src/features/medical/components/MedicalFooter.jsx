import { memo } from 'react'
import { MEDICAL_BRAND } from '../services/medicalConstants.js'

export const MedicalFooter = memo(() => (
  <footer style={{ background: '#0F172A', color: 'white', padding: '40px clamp(16px,5vw,60px) 24px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: 40, marginBottom: 32 }}>
      <div>
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>⚕️ {MEDICAL_BRAND.name}</div>
        <p style={{ color: '#94A3B8', fontSize: 14, lineHeight: 1.7 }}>Melayani kesehatan Anda dengan penuh dedikasi sejak {MEDICAL_BRAND.since}.</p>
      </div>
      <div>
        <div style={{ fontWeight: 700, marginBottom: 12 }}>Kontak</div>
        {[['📞', MEDICAL_BRAND.phone], ['✉️', MEDICAL_BRAND.email], ['📍', MEDICAL_BRAND.address]].map(([icon, val]) => (
          <div key={val} style={{ color: '#94A3B8', fontSize: 14, marginBottom: 6 }}>{icon} {val}</div>
        ))}
      </div>
      <div>
        <div style={{ fontWeight: 700, marginBottom: 12 }}>Jam Operasional</div>
        {[['Senin – Jumat', '07:00 – 21:00'], ['Sabtu – Minggu', '08:00 – 18:00'], ['UGD', '24 Jam']].map(([day, hour]) => (
          <div key={day} style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: 14, marginBottom: 6 }}>
            <span>{day}</span>
            <span style={{ color: '#0EA5E9' }}>{hour}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ borderTop: '1px solid #1E293B', paddingTop: 20, textAlign: 'center', color: '#475569', fontSize: 13 }}>
      © 2025 {MEDICAL_BRAND.name}. Hak Cipta Dilindungi.
    </div>
  </footer>
))
MedicalFooter.displayName = 'MedicalFooter'
