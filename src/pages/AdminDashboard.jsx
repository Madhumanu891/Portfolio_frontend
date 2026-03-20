import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { getProjects, createProject, deleteProject, getMessages, markRead, seedDB } from '../api'

const tabs = ['Projects', 'Messages', 'Settings']

export default function AdminDashboard() {
  const [tab, setTab]         = useState('Projects')
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [newProject, setNewProject] = useState({ title:'', description:'', longDescription:'', tags:'', github:'', liveUrl:'', featured:false })
  const navigate = useNavigate()

  useEffect(() => {
    loadProjects()
    loadMessages()
  }, [])

  const loadProjects = () => getProjects().then(r => setProjects(r.data)).catch(()=>{})
  const loadMessages = () => getMessages().then(r => setMessages(r.data)).catch(()=>{})

  const logout = () => { localStorage.removeItem('admin_token'); navigate('/admin/login') }

  const handleSeed = async () => {
    if (!confirm('This will reset all data with Madhu\'s info. Continue?')) return
    try {
      await seedDB()
      toast.success('Database seeded!')
      loadProjects()
    } catch { toast.error('Seed failed') }
  }

  const handleAddProject = async e => {
    e.preventDefault()
    try {
      await createProject({ ...newProject, tags: newProject.tags.split(',').map(t => t.trim()).filter(Boolean) })
      toast.success('Project added!')
      setShowForm(false)
      setNewProject({ title:'', description:'', longDescription:'', tags:'', github:'', liveUrl:'', featured:false })
      loadProjects()
    } catch { toast.error('Failed to add project') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return
    try {
      await deleteProject(id)
      toast.success('Deleted')
      loadProjects()
    } catch { toast.error('Failed to delete') }
  }

  const handleMarkRead = async (id) => {
    try { await markRead(id); loadMessages() } catch {}
  }

  const inputStyle = {
    width:'100%', padding:'10px 14px', background:'rgba(255,255,255,0.04)',
    border:'1px solid rgba(255,255,255,0.09)', borderRadius:8,
    color:'#f0f0f8', fontSize:14, fontFamily:'DM Sans, sans-serif', outline:'none',
  }

  const unread = messages.filter(m => !m.read).length

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', color:'var(--text)' }}>
      {/* Top bar */}
      <div style={{
        padding:'0 2rem', height:64, display:'flex', alignItems:'center', justifyContent:'space-between',
        borderBottom:'1px solid rgba(255,255,255,0.07)', background:'rgba(255,255,255,0.02)',
        position:'sticky', top:0, zIndex:100,
      }}>
        <div style={{ fontFamily:'Syne, sans-serif', fontSize:18, fontWeight:800, color:'#7effd4' }}>DM. Admin</div>
        <div style={{ display:'flex', gap:'0.75rem' }}>
          <a href="/" target="_blank" style={{ fontSize:12, padding:'7px 16px', border:'1px solid rgba(255,255,255,0.09)', borderRadius:8, color:'#a0a0c0' }}>View Site ↗</a>
          <button onClick={logout} style={{ fontSize:12, padding:'7px 16px', border:'1px solid rgba(255,100,100,0.2)', borderRadius:8, color:'#f87171', background:'none', cursor:'pointer' }}>Logout</button>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'2rem' }}>
        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px,1fr))', gap:'1rem', marginBottom:'2rem' }}>
          {[
            { label:'Total Projects', val:projects.length, color:'#7effd4' },
            { label:'Featured', val:projects.filter(p=>p.featured).length, color:'#5bc8ff' },
            { label:'Messages', val:messages.length, color:'#c084fc' },
            { label:'Unread', val:unread, color:'#fbbf24' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding:'1.25rem' }}>
              <div style={{ fontSize:28, fontFamily:'Syne, sans-serif', fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:12, color:'#606080', marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', gap:'0.5rem', marginBottom:'2rem', borderBottom:'1px solid rgba(255,255,255,0.07)', paddingBottom:'1rem' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding:'8px 20px', borderRadius:8, border:'none', cursor:'pointer',
              fontFamily:'Syne, sans-serif', fontSize:13, fontWeight:600,
              background: tab===t ? '#7effd4' : 'transparent',
              color: tab===t ? '#070710' : '#606080',
            }}>
              {t}{t==='Messages' && unread>0 ? ` (${unread})` : ''}
            </button>
          ))}
        </div>

        {/* Projects tab */}
        {tab === 'Projects' && (
          <div>
            <div style={{ display:'flex', justifyContent:'flex-end', gap:'0.75rem', marginBottom:'1.5rem' }}>
              <button onClick={() => setShowForm(!showForm)} className="btn btn-primary" style={{ fontSize:13 }}>
                {showForm ? 'Cancel' : '+ Add Project'}
              </button>
            </div>

            {showForm && (
              <motion.form onSubmit={handleAddProject} initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
                className="card" style={{ padding:'2rem', marginBottom:'2rem', display:'flex', flexDirection:'column', gap:'1rem' }}
              >
                <div style={{ fontFamily:'Syne, sans-serif', fontSize:16, fontWeight:700, marginBottom:'0.5rem' }}>Add New Project</div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div>
                    <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:4 }}>Title *</label>
                    <input required value={newProject.title} onChange={e=>setNewProject({...newProject,title:e.target.value})} style={inputStyle} placeholder="Project title" />
                  </div>
                  <div>
                    <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:4 }}>Tags (comma separated)</label>
                    <input value={newProject.tags} onChange={e=>setNewProject({...newProject,tags:e.target.value})} style={inputStyle} placeholder="React.js, Node.js, MongoDB" />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:4 }}>Short Description *</label>
                  <input required value={newProject.description} onChange={e=>setNewProject({...newProject,description:e.target.value})} style={inputStyle} placeholder="Brief description" />
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div>
                    <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:4 }}>GitHub URL</label>
                    <input value={newProject.github} onChange={e=>setNewProject({...newProject,github:e.target.value})} style={inputStyle} placeholder="https://github.com/..." />
                  </div>
                  <div>
                    <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:4 }}>Live URL</label>
                    <input value={newProject.liveUrl} onChange={e=>setNewProject({...newProject,liveUrl:e.target.value})} style={inputStyle} placeholder="https://..." />
                  </div>
                </div>
                <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:14, color:'#a0a0c0', cursor:'pointer' }}>
                  <input type="checkbox" checked={newProject.featured} onChange={e=>setNewProject({...newProject,featured:e.target.checked})} />
                  Featured project
                </label>
                <button type="submit" className="btn btn-primary" style={{ alignSelf:'flex-start', fontSize:13 }}>Save Project</button>
              </motion.form>
            )}

            <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
              {projects.map(p => (
                <div key={p._id} className="card" style={{ padding:'1.25rem 1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
                  <div>
                    <div style={{ fontSize:15, fontWeight:500, color:'#f0f0f8', display:'flex', alignItems:'center', gap:8 }}>
                      {p.title}
                      {p.featured && <span style={{ fontSize:10, padding:'2px 8px', background:'rgba(126,255,212,0.1)', color:'#7effd4', borderRadius:20, border:'1px solid rgba(126,255,212,0.2)' }}>Featured</span>}
                    </div>
                    <div style={{ fontSize:12, color:'#606080', marginTop:3 }}>{p.tags?.join(', ')}</div>
                  </div>
                  <button onClick={() => handleDelete(p._id)} style={{
                    fontSize:12, padding:'6px 14px', background:'rgba(248,113,113,0.08)',
                    border:'1px solid rgba(248,113,113,0.2)', borderRadius:8, color:'#f87171', cursor:'pointer',
                  }}>Delete</button>
                </div>
              ))}
              {projects.length === 0 && (
                <div style={{ textAlign:'center', padding:'3rem', color:'#606080', fontSize:14 }}>
                  No projects yet. <button onClick={handleSeed} style={{ color:'#7effd4', background:'none', border:'none', cursor:'pointer', textDecoration:'underline' }}>Seed sample data</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Messages tab */}
        {tab === 'Messages' && (
          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {messages.length === 0 && <div style={{ textAlign:'center', padding:'3rem', color:'#606080' }}>No messages yet.</div>}
            {messages.map(m => (
              <div key={m._id} className="card" style={{ padding:'1.5rem', opacity: m.read ? 0.6 : 1 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem', flexWrap:'wrap', gap:8 }}>
                  <div>
                    <span style={{ fontWeight:500, color:'#f0f0f8' }}>{m.name}</span>
                    <span style={{ color:'#606080', fontSize:13, marginLeft:8 }}>{m.email}</span>
                  </div>
                  <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
                    {!m.read && <span style={{ fontSize:10, padding:'3px 10px', background:'rgba(251,191,36,0.1)', color:'#fbbf24', borderRadius:20, border:'1px solid rgba(251,191,36,0.2)' }}>Unread</span>}
                    <span style={{ fontSize:11, color:'#404060' }}>{new Date(m.createdAt).toLocaleDateString()}</span>
                    {!m.read && <button onClick={()=>handleMarkRead(m._id)} style={{ fontSize:11, padding:'4px 10px', background:'none', border:'1px solid rgba(255,255,255,0.09)', borderRadius:6, color:'#a0a0c0', cursor:'pointer' }}>Mark Read</button>}
                  </div>
                </div>
                <div style={{ fontSize:13, fontWeight:500, color:'#a0a0c0', marginBottom:'0.5rem' }}>Re: {m.subject}</div>
                <div style={{ fontSize:13, color:'#606080', lineHeight:1.7 }}>{m.message}</div>
              </div>
            ))}
          </div>
        )}

        {/* Settings tab */}
        {tab === 'Settings' && (
          <div className="card" style={{ padding:'2rem', maxWidth:500 }}>
            <div style={{ fontFamily:'Syne, sans-serif', fontSize:16, fontWeight:700, marginBottom:'1.5rem' }}>Database Settings</div>
            <p style={{ fontSize:14, color:'#808099', marginBottom:'1.5rem', lineHeight:1.7 }}>
              Seed the database with Madhu's portfolio data (projects, skills, experience). This will overwrite existing data.
            </p>
            <button onClick={handleSeed} className="btn btn-primary" style={{ fontSize:13 }}>
              🌱 Seed Database with Portfolio Data
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
