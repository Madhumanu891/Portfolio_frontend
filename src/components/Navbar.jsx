import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About',      href: '/#about' },
  { label: 'Skills',     href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects',   href: '/projects' },
  { label: 'Contact',    href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        padding: '0 2rem',
        background: scrolled ? 'rgba(7,7,16,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '70px',
      }}
    >
      <Link to="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: '#7effd4', letterSpacing: '-0.5px' }}>
        DM.
      </Link>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="nav-desktop">
        {links.map(l => (
          <a key={l.label} href={l.href} style={{
            fontSize: 13, color: 'rgba(240,240,248,0.65)', letterSpacing: '0.04em',
            transition: 'color 0.2s', fontWeight: 400,
          }}
            onMouseEnter={e => e.target.style.color = '#f0f0f8'}
            onMouseLeave={e => e.target.style.color = 'rgba(240,240,248,0.65)'}
          >{l.label}</a>
        ))}
        <a href="/admin/login" style={{
          fontSize: 12, padding: '7px 18px',
          border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8,
          color: 'rgba(240,240,248,0.5)', transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.target.style.color = '#f0f0f8'; e.target.style.borderColor = 'rgba(255,255,255,0.25)' }}
          onMouseLeave={e => { e.target.style.color = 'rgba(240,240,248,0.5)'; e.target.style.borderColor = 'rgba(255,255,255,0.12)' }}
        >Admin</a>
      </div>

      {/* Hamburger */}
      <button onClick={() => setOpen(!open)} style={{
        display: 'none', background: 'none', border: 'none',
        color: '#f0f0f8', fontSize: 22, padding: 4,
      }} className="nav-hamburger">☰</button>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute', top: '70px', left: 0, right: 0,
              background: 'rgba(7,7,16,0.97)', backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem',
            }}
          >
            {links.map(l => (
              <a key={l.label} href={l.href} style={{ fontSize: 16, color: 'rgba(240,240,248,0.8)' }}>{l.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </motion.nav>
  )
}
