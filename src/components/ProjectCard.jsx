import { motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="card"
      style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
    >
      {/* Accent glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, #7effd4, #5bc8ff)',
        opacity: 0, transition: 'opacity 0.3s',
      }} className="card-top-line" />

      <style>{`.card:hover .card-top-line { opacity: 1 !important; }`}</style>

      <div style={{ fontSize: 11, fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#7effd4', letterSpacing: '0.1em', opacity: 0.5, marginBottom: '1rem' }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 19, fontWeight: 700, color: '#f0f0f8', marginBottom: '0.75rem', letterSpacing: '-0.3px' }}>
        {project.title}
      </div>

      <div style={{ fontSize: 13, color: '#808099', lineHeight: 1.7, flex: 1, marginBottom: '1.25rem' }}>
        {project.description}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: '1.5rem' }}>
        {project.tags.map(t => (
          <span key={t} style={{
            fontSize: 11, padding: '3px 10px', borderRadius: 20,
            background: 'rgba(91,200,255,0.08)', border: '1px solid rgba(91,200,255,0.15)',
            color: '#5bc8ff',
          }}>{t}</span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 12, color: '#a0a0c0', padding: '6px 14px',
            border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 12, color: '#7effd4', padding: '6px 14px',
            border: '1px solid rgba(126,255,212,0.2)', borderRadius: 8, transition: 'all 0.2s',
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Live Demo
          </a>
        )}
        {!project.github && !project.liveUrl && (
          <span style={{ fontSize: 12, color: '#404060' }}>Add links in admin panel</span>
        )}
      </div>
    </motion.div>
  )
}
