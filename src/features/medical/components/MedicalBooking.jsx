import { memo } from 'react'
import { SectionTitle } from '../../../components/index.jsx'
import { useBookingForm, useDoctors } from '../hooks/useMedical.js'
import { MEDICAL_BRAND } from '../services/medicalConstants.js'

const inputStyle = {
  width: '100%', padding: '12px 16px',
  border: '2px solid #E2E8F0', borderRadius: 12,
  fontSize: 15, outline: 'none', boxSizing: 'border-box',
  fontFamily: 'inherit', transition: 'border-color 0.2s',
}

export const MedicalBooking = memo(() => {
  const { form, handleChange, handleSubmit, submitted, loading } = useBookingForm()
  const { data: doctors } = useDoctors()

  if (submitted) return (
    <section id='kontak' style={{ padding: '80px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ background: '#DCFCE7', borderRadius: 24, padding: 48 }}>
          <div style={{ fontSize: 56 }}>✅</div>
          <h3 style={{ color: '#15803D', marginTop: 12, fontSize: 22 }}>Janji Berhasil Dikirim!</h3>
          <p style={{ color: '#166534', marginTop: 8 }}>Tim kami akan menghubungi Anda segera.</p>
        </div>
      </div>
    </section>
  )

  return (
    <section id='kontak' style={{ padding: '80px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <SectionTitle
          label='Booking'
          title='Buat Janji Sekarang'
          subtitle='Isi formulir di bawah dan tim kami akan menghubungi Anda dalam 30 menit.'
          accentColor='#0EA5E9'
        />
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
          {[
            { name: 'name',  label: 'Nama Lengkap',      type: 'text', placeholder: 'Nama Anda' },
            { name: 'phone', label: 'Nomor HP',           type: 'tel',  placeholder: '+62 8xx xxxx xxxx' },
            { name: 'date',  label: 'Tanggal Kunjungan',  type: 'date', placeholder: '' },
          ].map(f => (
            <div key={f.name}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>
                {f.label}
              </label>
              <input
                name={f.name} type={f.type} placeholder={f.placeholder}
                value={form[f.name]} onChange={handleChange} required
                style={inputStyle}
              />
            </div>
          ))}

          <div>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>
              Pilih Dokter
            </label>
            <select name='doctor' value={form.doctor} onChange={handleChange} required style={{ ...inputStyle, background: 'white' }}>
              <option value=''>— Pilih Dokter —</option>
              {doctors?.map(d => (
                <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>
              Catatan (opsional)
            </label>
            <textarea name='note' value={form.note} onChange={handleChange} rows={3}
              placeholder='Keluhan atau catatan khusus...'
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <button type='submit' disabled={loading} style={{
            background: 'linear-gradient(135deg,#0EA5E9,#2563EB)', color: 'white',
            border: 'none', padding: '16px', borderRadius: 12,
            fontSize: 16, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 8px 24px rgba(14,165,233,0.4)', opacity: loading ? 0.8 : 1,
          }}>
            {loading ? '⏳ Mengirim...' : '📅 Konfirmasi Janji Temu'}
          </button>

          <p style={{ textAlign: 'center', color: '#94A3B8', fontSize: 13 }}>
            Atau hubungi langsung via{' '}
            <a href={MEDICAL_BRAND.whatsapp} style={{ color: '#0EA5E9', fontWeight: 600 }}>WhatsApp</a>
          </p>
        </form>
      </div>
    </section>
  )
})
MedicalBooking.displayName = 'MedicalBooking'
