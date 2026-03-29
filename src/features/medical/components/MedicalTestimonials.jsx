import { memo } from 'react'
import { SectionTitle, AvatarCircle, StarRating, LoadingSpinner } from '../../../components/index.jsx'
import { useTestimonials } from '../hooks/useMedical.js'

export const MedicalTestimonials = memo(() => {
  const { data: testimonials, loading } = useTestimonials()

  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'linear-gradient(135deg,#EFF6FF,#E0F2FE)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionTitle label='Testimoni' title='Apa Kata Pasien Kami' accentColor='#0EA5E9' />
        {loading
          ? <LoadingSpinner />
          : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px,1fr))', gap: 24 }}>
              {testimonials?.map(t => (
                <div key={t.id} style={{ background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: 32, marginBottom: 12, color: '#0EA5E9' }}>❝</div>
                  <p style={{ color: '#374151', lineHeight: 1.8, marginBottom: 16, fontStyle: 'italic' }}>{t.text}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <AvatarCircle initials={t.name[0]} size={40} bg='#DBEAFE' color='#1D4ED8' />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                      <StarRating rating={t.rating} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        }
      </div>
    </section>
  )
})
MedicalTestimonials.displayName = 'MedicalTestimonials'
