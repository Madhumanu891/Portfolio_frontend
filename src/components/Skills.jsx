import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getSkills } from '../api'

const FALLBACK = [
  { name: 'React.js',      category: 'Frontend',  level: 90 },
  { name: 'Next.js',       category: 'Frontend',  level: 80 },
  { name: 'Redux Toolkit', category: 'Frontend',  level: 82 },
  { name: 'Tailwind CSS',  category: 'Frontend',  level: 88 },
  { name: 'HTML5 / CSS3',  category: 'Frontend',  level: 92 },
  { name: 'Node.js',       category: 'Backend',   level: 80 },
  { name: 'Express.js',    category: 'Backend',   level: 78 },
  { name: 'REST APIs',     category: 'Backend',   level: 85 },
  { name: 'JWT Auth',      category: 'Backend',   level: 80 },
  { name: 'MongoDB',       category: 'Database',  level: 82 },
  { name: 'MySQL',         category: 'Database',  level: 72 },
  { name: 'JavaScript',    category: 'Languages', level: 88 },
  { name: 'Python',        category: 'Languages', level: 75 },
  { name: 'Git & GitHub',  category: 'Tools',     level: 85 },
  { name: 'Figma → UI',    category: 'Tools',     level: 88 },
  { name: 'Axios',         category: 'Tools',     level: 82 },
]

const CATS = ['Frontend', 'Backend', 'Database', 'Languages', 'Tools']
const CAT_COLORS = {
  Frontend:  '#7effd4',
  Backend:   '#5bc8ff',
  Database:  '#c084fc',
  Languages: '#fbbf24',
  Tools:     '#fb7185',
}

export default function Skills() {
  const [skills, setSkills]   = useState([])
  const [active, setActive]   = useState('Frontend')

  useEffect(() => {
    getSkills()
      .then(r => setSkills(r.data.length ? r.data : FALLBACK))
      .catch(() => setSkills(FALLBACK))
  }, [])

  const filtered = skills.filter(s => s.category === active)

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-label">What I work with</div>
          <div className="section-title">Skills</div>
        </motion.div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {CATS.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '8px 20px', borderRadius: 30, border: 'none', cursor: 'pointer',
                fontFamily: 'Syne, sans-serif', fontSize: 13, fontWeight: 600,
                background: active === cat ? CAT_COLORS[cat] : 'rgba(255,255,255,0.05)',
                color: active === cat ? '#070710' : 'rgba(240,240,248,0.6)',
                transition: 'all 0.2s',
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Skill bars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card"
              style={{ padding: '1.25rem 1.5rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: '#f0f0f8' }}>{skill.name}</span>
                <span style={{ fontSize: 12, color: CAT_COLORS[active], fontWeight: 600 }}>{skill.level}%</span>
              </div>
              <div style={{ height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 4, overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    height: '100%', borderRadius: 4,
                    background: `linear-gradient(90deg, ${CAT_COLORS[active]}, ${CAT_COLORS[active]}99)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
