import { memo, useState } from 'react'
import { NavbarBase } from '../../../components/index.jsx'
import { useScrollActive } from '../hooks/useMedical.js'
import { MEDICAL_BRAND, MEDICAL_NAV } from '../services/medicalConstants.js'

export const MedicalNavbar = memo(({ active, onNav }) => {
  const scrolled = useScrollActive()

  const logo = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#0EA5E9,#2563EB)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚕️</div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 15, color: '#0F172A' }}>{MEDICAL_BRAND.name}</div>
        <div style={{ fontSize: 10, color: '#64748B' }}>Klinik Terpercaya</div>
      </div>
    </div>
  )

  const navLinks = MEDICAL_NAV.slice(0, 5).map(n => (
    <button key={n} onClick={() => onNav(n)} style={{
      background: 'none', border: 'none', padding: '8px 14px', cursor: 'pointer',
      fontSize: 14, fontWeight: active === n ? 700 : 500,
      color: active === n ? '#0EA5E9' : '#374151',
      borderRadius: 8, transition: 'all 0.2s',
    }}>{n}</button>
  ))

  const cta = (
    <button onClick={() => onNav('Kontak')} style={{
      background: 'linear-gradient(135deg,#0EA5E9,#2563EB)', color: 'white',
      border: 'none', padding: '10px 20px', borderRadius: 24, cursor: 'pointer',
      fontSize: 14, fontWeight: 700, boxShadow: '0 4px 14px rgba(14,165,233,0.4)',
    }}>Buat Janji</button>
  )

  return <NavbarBase scrolled={scrolled} logo={logo} cta={cta}>{navLinks}</NavbarBase>
})
MedicalNavbar.displayName = 'MedicalNavbar'
