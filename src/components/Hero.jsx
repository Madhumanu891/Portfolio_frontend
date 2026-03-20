import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function Hero() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>

      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(126,255,212,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(126,255,212,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(126,255,212,0.07) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '-5%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(91,200,255,0.06) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '8rem', paddingBottom: '4rem' }}>

        <motion.div {...fadeUp(0.1)} style={{ marginBottom: '1.5rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontSize: 12, letterSpacing: '0.1em', color: '#7effd4',
            background: 'rgba(126,255,212,0.08)', border: '1px solid rgba(126,255,212,0.2)',
            padding: '6px 16px', borderRadius: 30,
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%', background: '#7effd4',
              animation: 'pulse 2s ease infinite',
              display: 'inline-block',
            }} />
            OPEN TO WORK · MERN STACK DEVELOPER
          </span>
        </motion.div>

        <motion.h1 {...fadeUp(0.2)} style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(3.2rem, 9vw, 6.5rem)',
          fontWeight: 800,
          letterSpacing: '-3px',
          lineHeight: 0.95,
          marginBottom: '1.5rem',
          color: '#f0f0f8',
        }}>
          Dhanaveni<br />
          <span style={{
            background: 'linear-gradient(135deg, #7effd4 0%, #5bc8ff 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Madhu.</span>
        </motion.h1>

        <motion.div {...fadeUp(0.3)} style={{ fontSize: 20, color: '#a0a0c0', fontWeight: 300, marginBottom: '2.5rem', minHeight: 32 }}>
          I build&nbsp;
          <TypeAnimation
            sequence={[
              'beautiful React UIs', 2000,
              'full-stack MERN apps', 2000,
              'RESTful API systems', 2000,
              'responsive web apps', 2000,
            ]}
            repeat={Infinity}
            style={{ color: '#f0f0f8', fontWeight: 400 }}
          />
        </motion.div>

        <motion.p {...fadeUp(0.35)} style={{
          fontSize: 16, color: '#808099', maxWidth: 480, marginBottom: '3rem', lineHeight: 1.8,
        }}>
          Frontend Developer with hands-on experience in React.js, Redux Toolkit, and the full MERN stack. Currently interning at Vpush Technologies, Hyderabad.
        </motion.p>

        <motion.div {...fadeUp(0.4)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Let's Talk</a>
          <a
            href="/Dhanaveni_Madhu_Resume.pdf"
            download
            className="btn btn-outline"
            style={{ gap: 8 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Resume
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.5)} style={{
          display: 'flex', gap: '3rem', marginTop: '5rem',
          paddingTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.07)',
          flexWrap: 'wrap',
        }}>
          {[
            { num: '5+', label: 'Projects Shipped' },
            { num: '6mo', label: 'Work Experience' },
            { num: '10+', label: 'Technologies' },
            { num: '3', label: 'Certifications' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: '#7effd4', letterSpacing: '-1px' }}>{s.num}</div>
              <div style={{ fontSize: 12, color: '#606080', letterSpacing: '0.05em', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }
      `}</style>
    </section>
  )
}
