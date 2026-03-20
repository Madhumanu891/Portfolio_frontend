import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getProjects } from '../api'
import ProjectCard from '../components/ProjectCard'

const FALLBACK = [
  { _id:'1', title:'E-commerce Web App', description:'Full-stack e-commerce with auth, product management, and PayPal payments.', tags:['MongoDB','Express.js','React.js','Node.js','JWT','Context API'], featured:true, date:'Jun 2025' },
  { _id:'2', title:'Blogger Platform', description:'Next.js blog with SSR, user authentication, full CRUD for posts, and MongoDB.', tags:['Next.js','MongoDB','React.js','Tailwind CSS'], featured:true, date:'Jun 2025' },
  { _id:'3', title:'Result Portal', description:'Full-stack result management portal with admin controls and token-based auth.', tags:['MERN Stack','Context API','React Router'], featured:true, date:'May 2025' },
  { _id:'4', title:'MERN Todo App', description:'Task manager with real-time updates, active/completed views, and full CRUD.', tags:['React.js','Node.js','MongoDB','Axios'], featured:false, date:'Apr 2025' },
  { _id:'5', title:'Spam Detector', description:'ML-based social media spam detection using Net Spam framework and NLP.', tags:['Python','Machine Learning','NLP','Net Spam'], featured:false, date:'Jan 2023' },
]

const ALL_TAGS = ['All', 'React.js', 'Node.js', 'MongoDB', 'Next.js', 'Python', 'Express.js']

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [filter, setFilter]     = useState('All')
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    getProjects()
      .then(r => setProjects(r.data.length ? r.data : FALLBACK))
      .catch(() => setProjects(FALLBACK))
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'All' ? projects : projects.filter(p => p.tags.includes(filter))

  return (
    <main style={{ paddingTop: '5rem', minHeight: '100vh' }}>
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
        <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
          <div className="section-label">My work</div>
          <div className="section-title" style={{ marginBottom:'0.75rem' }}>All Projects</div>
          <p style={{ fontSize:15, color:'#808099', marginBottom:'2.5rem' }}>
            {projects.length} projects — from MERN apps to ML systems.
          </p>

          {/* Filter chips */}
          <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'3rem' }}>
            {ALL_TAGS.map(tag => (
              <button key={tag} onClick={() => setFilter(tag)} style={{
                padding:'7px 18px', borderRadius:30, border:'none', cursor:'pointer',
                fontFamily:'Syne, sans-serif', fontSize:12, fontWeight:600,
                background: filter === tag ? '#7effd4' : 'rgba(255,255,255,0.05)',
                color: filter === tag ? '#070710' : 'rgba(240,240,248,0.6)',
                transition:'all 0.2s',
              }}>{tag}</button>
            ))}
          </div>
        </motion.div>

        {loading ? (
          <div style={{ display:'flex', justifyContent:'center', padding:'4rem 0' }}>
            <div className="spinner" />
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:'1.25rem' }}>
            {filtered.map((p, i) => <ProjectCard key={p._id} project={p} index={i} />)}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign:'center', padding:'4rem 0', color:'#606080' }}>
            No projects found with that filter.
          </div>
        )}
      </div>
    </main>
  )
}
