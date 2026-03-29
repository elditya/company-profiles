import { JasaNavbar, JasaHero, JasaServices, JasaCaseStudies, JasaProcess, JasaTestimonials, JasaConsultForm, JasaFooter } from './components/JasaComponents.jsx'

export default function JasaProfile() {
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: 'white', minHeight: '100vh' }}>
      <JasaNavbar />
      <JasaHero />
      <JasaServices />
      <JasaCaseStudies />
      <JasaProcess />
      <JasaTestimonials />
      <JasaConsultForm />
      <JasaFooter />
    </div>
  )
}
