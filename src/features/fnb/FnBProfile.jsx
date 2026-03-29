import { FnBNavbar, FnBHero, FnBMenu, FnBTestimonials, FnBOrderForm, FnBFooter } from './components/FnBComponents.jsx'

export default function FnBProfile() {
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: 'white', minHeight: '100vh' }}>
      <FnBNavbar />
      <FnBHero />
      <FnBMenu />
      <FnBTestimonials />
      <FnBOrderForm />
      <FnBFooter />
    </div>
  )
}
