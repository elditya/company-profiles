import { useState } from 'react'
import { PropertyNavbar, PropertyHero, PropertyListings, PropertyAgents, PropertyModal, PropertyFooter } from './components/PropertyComponents.jsx'

export default function PropertyProfile() {
  const [selected, setSelected] = useState(null)
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: '#F8FAFC', minHeight: '100vh' }}>
      <PropertyNavbar />
      <PropertyHero />
      <PropertyListings onContact={setSelected} />
      <PropertyAgents />
      <PropertyModal selected={selected} onClose={() => setSelected(null)} />
      <PropertyFooter />
    </div>
  )
}
