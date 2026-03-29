import { memo } from 'react'
import { LoadingSpinner } from '../../../components/index.jsx'
import { useJasaServices, useCaseStudies, useJasaTestimonials, useProcess, useConsultForm, useScrollActive } from '../hooks/useJasa.js'

const JASA_BRAND = { name: 'Nexus Creative Agency' }
const JASA_STATS = [['80+','Klien Aktif'],['250+','Project Done'],['340%','Avg. Growth'],['5★','Rating']]

const Tag = memo(({ children }) => (
  <span style={{ background: 'rgba(139,92,246,0.1)', color: '#7C3AED', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{children}</span>
))

// ─── Navbar ───────────────────────────────────────────────────
export const JasaNavbar = memo(() => {
  const scrolled = useScrollActive()
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.3s', padding: '0 clamp(16px,5vw,60px)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        <div style={{ fontWeight: 900, fontSize: 18, background: 'linear-gradient(90deg,#7C3AED,#2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>⚡ {JASA_BRAND.name}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {['Layanan','Portfolio','Proses','Tentang'].map(n => (
            <button key={n} style={{ background: 'none', border: 'none', color: '#374151', padding: '8px 14px', cursor: 'pointer', fontSize: 14 }}>{n}</button>
          ))}
          <button style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '10px 22px', borderRadius: 24, cursor: 'pointer', fontSize: 14, fontWeight: 700, boxShadow: '0 4px 14px rgba(124,58,237,0.4)' }}>💬 Konsultasi Gratis</button>
        </div>
      </div>
    </nav>
  )
})

// ─── Hero ─────────────────────────────────────────────────────
export const JasaHero = memo(() => (
  <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 40%,#E0E7FF 100%)', padding: '100px clamp(16px,5vw,60px) 60px', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: -200, right: -200, width: 600, height: 600, background: 'radial-gradient(circle,rgba(124,58,237,0.15) 0%,transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 60, alignItems: 'center', width: '100%', position: 'relative' }}>
      <div>
        <span style={{ background: 'rgba(124,58,237,0.1)', color: '#7C3AED', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>🏆 Agency Digital Terpercaya</span>
        <h1 style={{ fontSize: 'clamp(28px,4.5vw,56px)', fontWeight: 900, color: '#111827', lineHeight: 1.05, margin: '20px 0 16px' }}>
          Solusi Profesional<br />untuk <span style={{ background: 'linear-gradient(90deg,#7C3AED,#2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Bisnis Anda</span>
        </h1>
        <p style={{ fontSize: 17, color: '#4B5563', lineHeight: 1.8, marginBottom: 36 }}>
          Kami membantu bisnis berkembang dengan strategi digital yang tepat dan eksekusi yang terukur.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <button style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '16px 32px', borderRadius: 50, cursor: 'pointer', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(124,58,237,0.4)' }}>💬 Konsultasi Gratis</button>
          <button style={{ background: 'white', color: '#374151', border: '2px solid #E5E7EB', padding: '16px 28px', borderRadius: 50, cursor: 'pointer', fontSize: 16, fontWeight: 600 }}>📂 Lihat Portfolio</button>
        </div>
        <div style={{ display: 'flex', gap: 32, marginTop: 40, flexWrap: 'wrap' }}>
          {JASA_STATS.map(([v,l]) => (
            <div key={l}>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#7C3AED' }}>{v}</div>
              <div style={{ fontSize: 12, color: '#9CA3AF' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'relative', height: 360 }}>
        {[{t:'📈 +340% Leads',y:20,x:20},{t:'🎯 ROI Terukur',y:110,x:200},{t:'🔥 80+ Klien',y:220,x:30},{t:'⚡ 2x Lebih Cepat',y:290,x:200}].map((c,i) => (
          <div key={i} style={{ position: 'absolute', top: c.y, left: c.x, background: 'white', borderRadius: 14, padding: '14px 20px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', fontSize: 14, fontWeight: 700, color: '#111827', border: '1px solid rgba(124,58,237,0.1)', whiteSpace: 'nowrap' }}>{c.t}</div>
        ))}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 120, height: 120, background: 'linear-gradient(135deg,#7C3AED,#2563EB)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, boxShadow: '0 16px 50px rgba(124,58,237,0.4)' }}>⚡</div>
      </div>
    </div>
  </section>
))

// ─── Services ─────────────────────────────────────────────────
export const JasaServices = memo(() => {
  const { data: services, loading } = useJasaServices()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: '#FAFAFA' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#7C3AED', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Layanan Kami</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#111827', margin: '8px 0 12px' }}>Apa yang Kami Tawarkan</h2>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
            {services?.map(s => (
              <div key={s.id} style={{ background: 'white', borderRadius: 20, padding: 28, border: '1px solid #F3F4F6', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow='0 16px 40px rgba(124,58,237,0.1)'; e.currentTarget.style.borderColor='#DDD6FE'; e.currentTarget.style.transform='translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor='#F3F4F6'; e.currentTarget.style.transform='translateY(0)' }}
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 17, color: '#111827', marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {s.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Case Studies ─────────────────────────────────────────────
export const JasaCaseStudies = memo(() => {
  const { data: cases, loading } = useCaseStudies()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#7C3AED', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Case Study</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#111827', margin: '8px 0' }}>Hasil Nyata untuk Klien</h2>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
            {cases?.map(c => (
              <div key={c.id} style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #F3F4F6' }}>
                <div style={{ background: c.color, padding: '32px 28px', textAlign: 'center' }}>
                  <div style={{ fontSize: 40, fontWeight: 900, color: '#7C3AED' }}>{c.result}</div>
                  <div style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>{c.duration}</div>
                </div>
                <div style={{ padding: '20px 28px' }}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#111827' }}>{c.client}</div>
                  <div style={{ color: '#6B7280', fontSize: 13, marginBottom: 8 }}>{c.industry}</div>
                  <Tag>{c.service}</Tag>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
})

// ─── Process ──────────────────────────────────────────────────
export const JasaProcess = memo(() => {
  const process = useProcess()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'linear-gradient(135deg,#F5F3FF,#EDE9FE)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span style={{ color: '#7C3AED', fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>Cara Kerja Kami</span>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#111827', margin: '8px 0' }}>Proses yang Transparan</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 24 }}>
          {process.map(p => (
            <div key={p.step} style={{ textAlign: 'center' }}>
              <div style={{ width: 64, height: 64, margin: '0 auto 16px', borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, boxShadow: '0 8px 24px rgba(124,58,237,0.3)' }}>{p.step}</div>
              <h3 style={{ fontWeight: 700, fontSize: 15, color: '#111827', marginBottom: 6 }}>{p.title}</h3>
              <p style={{ color: '#6B7280', fontSize: 13, lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

// ─── Testimonials ─────────────────────────────────────────────
export const JasaTestimonials = memo(() => {
  const { data: testimonials, loading } = useJasaTestimonials()
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#111827' }}>Apa Kata Klien Kami</h2>
        </div>
        {loading ? <LoadingSpinner /> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
            {testimonials?.map(t => (
              <div key={t.id} style={{ background: '#FAFAFA', borderRadius: 20, padding: 28, border: '1px solid #F3F4F6' }}>
                <div style={{ color: '#7C3AED', fontSize: 36, marginBottom: 12 }}>❝</div>
                <p style={{ color: '#374151', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>{t.text}</p>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#111827' }}>{t.name}</div>
                    <div style={{ color: '#7C3AED', fontSize: 12 }}>{t.role}</div>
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

// ─── Consult Form ─────────────────────────────────────────────
export const JasaConsultForm = memo(() => {
  const { form, handleChange, handleSubmit, submitted, loading } = useConsultForm()
  const { data: services } = useJasaServices()
  const inp = { width: '100%', padding: '12px 16px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 15, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', background: '#FAFAFA' }
  return (
    <section style={{ padding: '80px clamp(16px,5vw,60px)', background: 'linear-gradient(135deg,#F5F3FF,#EDE9FE)' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontSize: 'clamp(24px,4vw,36px)', fontWeight: 800, color: '#111827', marginBottom: 8 }}>💬 Konsultasi Gratis</h2>
          <p style={{ color: '#6B7280' }}>Ceritakan kebutuhan bisnis Anda — tim kami siap membantu dalam 24 jam</p>
        </div>
        {submitted ? (
          <div style={{ background: 'white', borderRadius: 24, padding: 48, textAlign: 'center', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
            <div style={{ fontSize: 64 }}>🎉</div>
            <h3 style={{ color: '#7C3AED', marginTop: 12 }}>Terima Kasih!</h3>
            <p style={{ color: '#6B7280', marginTop: 8 }}>Tim kami akan menghubungi Anda dalam 24 jam.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: 24, padding: 32, boxShadow: '0 8px 40px rgba(0,0,0,0.08)', display: 'grid', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>Nama</label><input name='name' value={form.name} onChange={handleChange} placeholder='Nama Anda' style={inp} required /></div>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>Email</label><input name='email' type='email' value={form.email} onChange={handleChange} placeholder='email@bisnis.com' style={inp} required /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>Telepon</label><input name='phone' value={form.phone} onChange={handleChange} placeholder='+62 8xx...' style={inp} /></div>
              <div><label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>Perusahaan</label><input name='company' value={form.company} onChange={handleChange} placeholder='PT. Nama Perusahaan' style={inp} /></div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>Layanan yang Dibutuhkan</label>
              <select name='service' value={form.service} onChange={handleChange} style={{ ...inp }}>
                <option value=''>— Pilih Layanan —</option>
                {services?.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 14, color: '#374151' }}>Ceritakan Kebutuhan Anda</label>
              <textarea name='message' value={form.message} onChange={handleChange} placeholder='Ceritakan tantangan bisnis yang Anda hadapi...' rows={4} style={{ ...inp, resize: 'vertical' }} />
            </div>
            <button type='submit' disabled={loading} style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '16px', borderRadius: 12, cursor: loading ? 'not-allowed' : 'pointer', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(124,58,237,0.4)', opacity: loading ? 0.8 : 1 }}>
              {loading ? '⏳ Mengirim...' : '🚀 Kirim & Mulai Konsultasi'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
})

// ─── Footer ───────────────────────────────────────────────────
export const JasaFooter = memo(() => (
  <footer style={{ background: '#111827', color: 'white', padding: '32px clamp(16px,5vw,60px)', textAlign: 'center' }}>
    <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8, background: 'linear-gradient(90deg,#A78BFA,#60A5FA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>⚡ {JASA_BRAND.name}</div>
    <p style={{ color: '#6B7280', fontSize: 14 }}>Mitra pertumbuhan digital bisnis Anda</p>
    <p style={{ color: '#374151', fontSize: 12, marginTop: 12 }}>© 2025 {JASA_BRAND.name}. All rights reserved.</p>
  </footer>
))
