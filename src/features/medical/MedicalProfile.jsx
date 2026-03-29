import { useCallback } from 'react'
import { MedicalNavbar }      from './components/MedicalNavbar.jsx'
import { MedicalHero }        from './components/MedicalHero.jsx'
import { MedicalServices }    from './components/MedicalServices.jsx'
import { MedicalDoctors }     from './components/MedicalDoctors.jsx'
import { MedicalTestimonials } from './components/MedicalTestimonials.jsx'
import { MedicalBooking }     from './components/MedicalBooking.jsx'
import { MedicalFooter }      from './components/MedicalFooter.jsx'
import { useState } from 'react'

export default function MedicalProfile() {
  const [activeNav, setActiveNav] = useState('Beranda')

  const handleNav = useCallback((name) => {
    setActiveNav(name)
    const scrollMap = { Layanan: 'layanan', Dokter: 'dokter', Kontak: 'kontak' }
    const id = scrollMap[name]
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: '100vh', background: 'white' }}>
      <MedicalNavbar active={activeNav} onNav={handleNav} />
      <MedicalHero onCTA={() => handleNav('Kontak')} />
      <MedicalServices />
      <MedicalDoctors />
      <MedicalTestimonials />
      <MedicalBooking />
      <MedicalFooter />
    </div>
  )
}
