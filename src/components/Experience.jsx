import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getExperience } from '../api'

const FALLBACK = [{
  role: 'Associate Software Intern',
  company: 'Vpush Technologies',
  duration: 'Sep 2025 – Present',
  location: 'Hyderabad, India',
  current: true,
  description: [
    'Converted Figma designs into pixel-perfect, fully responsive UI using React.js and Tailwind CSS',
    'Built interactive dashboard interfaces with charts, tables, filters, and reusable components',
    'Implemented Redux Toolkit for state management, improving data flow and reducing re-renders',
    'Integrated RESTful APIs with proper error handling and optimized rendering performance',
    'Ensured performance optimization, code readability, and UI consistency across the application',
  ]
}]

export default function Experience() {
  const [exp, setExp] = useState([])

  useEffect(() => {
    getExperience()
      .then(r => setExp(r.data.length ? r.data : FALLBACK))
      .catch(() => setExp(FALLBACK))
  }, [])

  return (
    <section id="experience" className="section" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-label">Where I've worked</div>
          <div className="section-title">Experience</div>
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: 2, background: 'linear-gradient(180deg, #7effd4, rgba(126,255,212,0.1))',
            borderRadius: 2,
          }} />

          {exp.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{ position: 'relative', marginBottom: '2.5rem' }}
            >
              {/* Dot */}
              <div style={{
                position: 'absolute', left: -2.5 - 32, top: 6,
                width: 12, height: 12, borderRadius: '50%',
                background: e.current ? '#7effd4' : '#303050',
                border: '2px solid #070710',
                boxShadow: e.current ? '0 0 12px rgba(126,255,212,0.6)' : 'none',
              }} />

              <div className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: '1.25rem' }}>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 20, fontWeight: 700, color: '#f0f0f8' }}>{e.role}</div>
                    <div style={{ fontSize: 14, color: '#7effd4', fontWeight: 500, marginTop: 3 }}>{e.company}</div>
                    {e.location && <div style={{ fontSize: 12, color: '#606080', marginTop: 2 }}>{e.location}</div>}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <span style={{
                      fontSize: 12, padding: '4px 14px', borderRadius: 20,
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                      color: '#a0a0c0',
                    }}>{e.duration}</span>
                    {e.current && (
                      <span style={{
                        fontSize: 11, padding: '3px 10px', borderRadius: 20,
                        background: 'rgba(126,255,212,0.1)', border: '1px solid rgba(126,255,212,0.2)',
                        color: '#7effd4',
                      }}>● Current</span>
                    )}
                  </div>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {e.description.map((d, j) => (
                    <li key={j} style={{ fontSize: 14, color: '#a0a0c0', paddingLeft: '1.25rem', position: 'relative', lineHeight: 1.7 }}>
                      <span style={{ position: 'absolute', left: 0, color: '#7effd4', fontSize: 12, top: 4 }}>→</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
