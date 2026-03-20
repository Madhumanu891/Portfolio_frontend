import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Contact from '../components/Contact'
import { useEffect, useState } from 'react'
import { getProjects } from '../api'
import ProjectCard from '../components/ProjectCard'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const FALLBACK = [
  { _id:'1', title:'E-commerce Web App', description:'Full-stack e-commerce with auth, product management, and PayPal payments. Role-based access via JWT.', tags:['MongoDB','Express.js','React.js','Node.js','JWT'], github:'', liveUrl:'', featured:true },
  { _id:'2', title:'Blogger Platform', description:'Next.js blog with SSR, user auth, full CRUD for posts, and MongoDB persistence.', tags:['Next.js','MongoDB','Tailwind CSS','SSR'], github:'', liveUrl:'', featured:true },
  { _id:'3', title:'Result Portal', description:'Full-stack result management with admin controls, Context API auth, and token verification.', tags:['MERN Stack','Context API','React Router'], github:'', liveUrl:'', featured:true },
]

function FeaturedProjects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    getProjects()
      .then(r => setProjects((r.data.length ? r.data : FALLBACK).filter(p => p.featured).slice(0,3)))
      .catch(() => setProjects(FALLBACK))
  }, [])

  return (
    <section id="projects" className="section" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}
          style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'1rem', marginBottom:'3rem' }}
        >
          <div>
            <div className="section-label">Things I've built</div>
            <div className="section-title">Featured Projects</div>
          </div>
          <Link to="/projects" style={{
            fontSize:13, color:'#7effd4', display:'inline-flex', alignItems:'center', gap:6,
            padding:'8px 20px', border:'1px solid rgba(126,255,212,0.2)', borderRadius:8,
            transition:'all 0.2s',
          }}>View All Projects →</Link>
        </motion.div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px,1fr))', gap:'1.25rem' }}>
          {projects.map((p,i) => <ProjectCard key={p._id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'5rem', alignItems:'center' }}>
          <motion.div
            initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
            transition={{ duration:0.6 }} viewport={{ once:true }}
          >
            <div className="section-label">Who I am</div>
            <div className="section-title" style={{ marginBottom:'1.5rem' }}>About Me</div>
            <p style={{ fontSize:15, color:'#808099', lineHeight:1.9, marginBottom:'1.25rem' }}>
              I'm a passionate <strong style={{ color:'#f0f0f8', fontWeight:500 }}>Frontend &amp; MERN Stack Developer</strong> from Hyderabad, India. I love turning ideas into real, beautiful web experiences — from pixel-perfect UIs to robust full-stack applications.
            </p>
            <p style={{ fontSize:15, color:'#808099', lineHeight:1.9, marginBottom:'2rem' }}>
              Currently interning at <strong style={{ color:'#7effd4', fontWeight:500 }}>Vpush Technologies</strong>, where I convert Figma designs into responsive interfaces and build dashboard UIs using React.js, Redux Toolkit, and Tailwind CSS.
            </p>
            <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap' }}>
              {['B.Tech CSE', 'CGPA 7.14', 'Hyderabad, India', 'Available Now'].map(t => (
                <span key={t} style={{
                  fontSize:12, padding:'5px 14px', borderRadius:20,
                  background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.09)',
                  color:'#a0a0c0',
                }}>{t}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
            transition={{ duration:0.6 }} viewport={{ once:true }}
            style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}
          >
            {[
              { icon:'⚛️', title:'React Expert', desc:'Building fast, interactive UIs with React & Next.js' },
              { icon:'🟢', title:'Node.js', desc:'RESTful APIs and server-side logic with Express' },
              { icon:'🍃', title:'MongoDB', desc:'Flexible NoSQL data modeling with Mongoose' },
              { icon:'🎨', title:'UI/UX', desc:'Figma-to-code with pixel-perfect precision' },
            ].map(item => (
              <div key={item.title} className="card" style={{ padding:'1.5rem' }}>
                <div style={{ fontSize:24, marginBottom:'0.75rem' }}>{item.icon}</div>
                <div style={{ fontFamily:'Syne, sans-serif', fontSize:14, fontWeight:700, color:'#f0f0f8', marginBottom:'0.5rem' }}>{item.title}</div>
                <div style={{ fontSize:12, color:'#606080', lineHeight:1.6 }}>{item.desc}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <FeaturedProjects />
      <Contact />
    </main>
  )
}
