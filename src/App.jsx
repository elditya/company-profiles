import { useState, lazy, Suspense } from 'react'

// Lazy load setiap profile — code splitting otomatis
const MedicalProfile   = lazy(() => import('./features/medical/MedicalProfile.jsx'))
const AutomotiveProfile = lazy(() => import('./features/automotive/AutomotiveProfile.jsx'))
const FnBProfile       = lazy(() => import('./features/fnb/FnBProfile.jsx'))
const PropertyProfile  = lazy(() => import('./features/property/PropertyProfile.jsx'))
const JasaProfile      = lazy(() => import('./features/jasa/JasaProfile.jsx'))

const PROFILES = [
  { key: 'medical',     label: '🏥 Medical',    component: MedicalProfile },
  { key: 'automotive',  label: '🚗 Otomotif',   component: AutomotiveProfile },
  { key: 'fnb',         label: '🍔 F&B',        component: FnBProfile },
  { key: 'property',    label: '🏡 Properti',   component: PropertyProfile },
  { key: 'jasa',        label: '🧑‍💼 Jasa',      component: JasaProfile },
]

const LoadingScreen = () => (
  <div style={{
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#F8FAFC',
    flexDirection: 'column', gap: 16,
  }}>
    <div style={{ fontSize: 40 }}>⏳</div>
    <p style={{ color: '#64748B', fontFamily: 'system-ui, sans-serif' }}>Memuat halaman...</p>
  </div>
)

export default function App() {
  const [active, setActive] = useState('medical')
  const current = PROFILES.find(p => p.key === active)
  const Component = current.component

  return (
    <>
      {/* Switcher bar — hapus ini di production, tinggal pilih satu profile */}
      <div style={{
        position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
        background: 'rgba(15,23,42,0.92)', backdropFilter: 'blur(12px)',
        borderRadius: 50, padding: '8px 12px', display: 'flex', gap: 6,
        zIndex: 9999, boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      }}>
        {PROFILES.map(p => (
          <button key={p.key} onClick={() => setActive(p.key)} style={{
            padding: '8px 16px', borderRadius: 50, border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
            background: active === p.key ? 'white' : 'transparent',
            color: active === p.key ? '#0F172A' : 'rgba(255,255,255,0.6)',
          }}>{p.label}</button>
        ))}
      </div>

      <Suspense fallback={<LoadingScreen />}>
        <Component />
      </Suspense>
    </>
  )
}
