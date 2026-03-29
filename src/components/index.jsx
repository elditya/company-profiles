import { memo } from 'react'

// ─── Badge ────────────────────────────────────────────────────
export const Badge = memo(({ children, bg = '#E0F2FE', color = '#0369A1' }) => (
  <span style={{
    background: bg, color, padding: '3px 12px',
    borderRadius: 20, fontSize: 12, fontWeight: 700,
    display: 'inline-block',
  }}>
    {children}
  </span>
))
Badge.displayName = 'Badge'

// ─── StarRating ───────────────────────────────────────────────
export const StarRating = memo(({ rating = 5 }) => (
  <span>
    <span style={{ color: '#F59E0B', fontSize: 13 }}>{'★'.repeat(Math.floor(rating))}</span>
    <span style={{ color: '#D1D5DB', fontSize: 13 }}>{'★'.repeat(5 - Math.floor(rating))}</span>
    <span style={{ color: '#6B7280', fontSize: 12, marginLeft: 4 }}>{rating}</span>
  </span>
))
StarRating.displayName = 'StarRating'

// ─── AvatarCircle ─────────────────────────────────────────────
export const AvatarCircle = memo(({ initials, size = 56, bg = '#DBEAFE', color = '#1D4ED8' }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: bg, color,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 700, fontSize: size * 0.3, flexShrink: 0,
    userSelect: 'none',
  }}>
    {initials}
  </div>
))
AvatarCircle.displayName = 'AvatarCircle'

// ─── SectionTitle ─────────────────────────────────────────────
export const SectionTitle = memo(({ label, title, subtitle, accentColor = '#0EA5E9' }) => (
  <div style={{ textAlign: 'center', marginBottom: 48 }}>
    <span style={{ color: accentColor, fontWeight: 600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2 }}>
      {label}
    </span>
    <h2 style={{
      fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800,
      color: '#0F172A', margin: '8px 0 12px', lineHeight: 1.2,
    }}>
      {title}
    </h2>
    {subtitle && (
      <p style={{ color: '#64748B', maxWidth: 520, margin: '0 auto', lineHeight: 1.7, fontSize: 16 }}>
        {subtitle}
      </p>
    )}
  </div>
))
SectionTitle.displayName = 'SectionTitle'

// ─── Card ─────────────────────────────────────────────────────
export const Card = memo(({ children, style = {} }) => (
  <div style={{
    background: 'white', borderRadius: 20, border: '1px solid #F1F5F9',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)', transition: 'all 0.3s',
    ...style,
  }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-6px)'
      e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'
    }}
  >
    {children}
  </div>
))
Card.displayName = 'Card'

// ─── Button ───────────────────────────────────────────────────
export const Button = memo(({ children, onClick, variant = 'primary', style = {} }) => {
  const variants = {
    primary: { background: 'linear-gradient(135deg,#0EA5E9,#2563EB)', color: 'white', border: 'none' },
    outline: { background: 'white', color: '#0F172A', border: '2px solid #E2E8F0' },
    ghost:   { background: 'transparent', color: '#374151', border: '1px solid #E5E7EB' },
  }
  return (
    <button onClick={onClick} style={{
      padding: '12px 24px', borderRadius: 50, cursor: 'pointer',
      fontSize: 15, fontWeight: 700, transition: 'all 0.2s',
      ...variants[variant], ...style,
    }}>
      {children}
    </button>
  )
})
Button.displayName = 'Button'

// ─── LoadingSpinner ───────────────────────────────────────────
export const LoadingSpinner = memo(({ text = 'Memuat...' }) => (
  <div style={{ textAlign: 'center', padding: 60, color: '#94A3B8' }}>
    <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
    <p>{text}</p>
  </div>
))
LoadingSpinner.displayName = 'LoadingSpinner'

// ─── Navbar (shared base) ─────────────────────────────────────
export const NavbarBase = memo(({ scrolled, logo, children, cta }) => (
  <nav style={{
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
    backdropFilter: scrolled ? 'blur(10px)' : 'none',
    boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.08)' : 'none',
    transition: 'all 0.3s', padding: '0 clamp(16px,5vw,60px)',
  }}>
    <div style={{
      maxWidth: 1200, margin: '0 auto',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 70,
    }}>
      {logo}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {children}
        {cta}
      </div>
    </div>
  </nav>
))
NavbarBase.displayName = 'NavbarBase'
