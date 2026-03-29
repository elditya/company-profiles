import { memo } from 'react'
import { SectionTitle, LoadingSpinner } from '../../../components/index.jsx'
import { useMedicalServices } from '../hooks/useMedical.js'

const ServiceCard = memo(({ service }) => (
  <div style={{
    background: 'white', borderRadius: 20, padding: 28, cursor: 'pointer',
    border: '1px solid #F1F5F9', transition: 'all 0.3s',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)';    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)' }}
  >
    <div style={{ width: 56, height: 56, background: service.color, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 16 }}>
      {service.icon}
    </div>
    <h3 style={{ fontWeight: 700, fontSize: 17, color: '#0F172A', marginBottom: 8 }}>{service.title}</h3>
    <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{service.desc}</p>
  </div>
))
ServiceCard.displayName = 'ServiceCard'

export const MedicalServices = memo(() => {
  const { data: services, loading } = useMedicalServices()

  return (
    <section id='layanan' style={{ padding: '80px clamp(16px,5vw,60px)', background: '#FAFBFF' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionTitle
          label='Layanan Kami'
          title='Spesialisasi Medis Lengkap'
          subtitle='Kami menyediakan layanan kesehatan komprehensif dengan teknologi terkini dan dokter berpengalaman.'
          accentColor='#0EA5E9'
        />
        {loading
          ? <LoadingSpinner text='Memuat layanan...' />
          : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))', gap: 24 }}>
              {services?.map(s => <ServiceCard key={s.id} service={s} />)}
            </div>
          )
        }
      </div>
    </section>
  )
})
MedicalServices.displayName = 'MedicalServices'
