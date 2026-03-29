import { memo } from 'react'
import { SectionTitle, AvatarCircle, Badge, StarRating, LoadingSpinner } from '../../../components/index.jsx'
import { useDoctors } from '../hooks/useMedical.js'

const DoctorCard = memo(({ doctor }) => (
  <div style={{ background: '#FAFBFF', borderRadius: 20, padding: 28, border: '1px solid #F1F5F9' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
      <AvatarCircle initials={doctor.avatar} size={60} bg='#DBEAFE' color='#1D4ED8' />
      <div>
        <div style={{ fontWeight: 700, fontSize: 15, color: '#0F172A' }}>{doctor.name}</div>
        <div style={{ color: '#0EA5E9', fontSize: 13, fontWeight: 500 }}>{doctor.specialty}</div>
      </div>
    </div>

    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
      <span style={{ color: '#64748B', fontSize: 13 }}>⏱ Pengalaman {doctor.exp}</span>
      <Badge
        bg={doctor.available ? '#DCFCE7' : '#FEE2E2'}
        color={doctor.available ? '#15803D' : '#B91C1C'}
      >
        {doctor.available ? '● Tersedia' : '● Penuh'}
      </Badge>
    </div>

    <StarRating rating={doctor.rating} />

    <button style={{
      width: '100%', marginTop: 16, padding: '11px 0',
      background: doctor.available ? 'linear-gradient(135deg,#0EA5E9,#2563EB)' : '#F1F5F9',
      color: doctor.available ? 'white' : '#94A3B8',
      border: 'none', borderRadius: 12,
      cursor: doctor.available ? 'pointer' : 'not-allowed',
      fontWeight: 600, fontSize: 14, transition: 'opacity 0.2s',
    }}>
      {doctor.available ? 'Buat Janji' : 'Tidak Tersedia'}
    </button>
  </div>
))
DoctorCard.displayName = 'DoctorCard'

export const MedicalDoctors = memo(() => {
  const { data: doctors, loading } = useDoctors()

  return (
    <section id='dokter' style={{ padding: '80px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionTitle
          label='Tim Kami'
          title='Dokter Spesialis Berpengalaman'
          subtitle='Dipercaya ribuan pasien, tim dokter kami hadir untuk memberikan perawatan terbaik.'
          accentColor='#0EA5E9'
        />
        {loading
          ? <LoadingSpinner text='Memuat data dokter...' />
          : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px,1fr))', gap: 24 }}>
              {doctors?.map(d => <DoctorCard key={d.id} doctor={d} />)}
            </div>
          )
        }
      </div>
    </section>
  )
})
MedicalDoctors.displayName = 'MedicalDoctors'
