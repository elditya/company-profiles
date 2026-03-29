import { useBookingWA } from './hooks/useAuto.js'
import {
  AutoNavbar,
  AutoHero,
  AutoServices,
  AutoBeforeAfter,
  AutoPromos,
  AutoFooter,
} from './components/AutoComponents.jsx'

export default function AutomotiveProfile() {
  const bookWA = useBookingWA()
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: '#0F0F0F', color: 'white', minHeight: '100vh' }}>
      <AutoNavbar onBook={bookWA} />
      <AutoHero onBook={bookWA} />
      <AutoServices />
      <AutoBeforeAfter />
      <AutoPromos />
      <AutoFooter />
    </div>
  )
}
