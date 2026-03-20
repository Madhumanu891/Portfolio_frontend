import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { adminLogin } from '../api'

export default function AdminLogin() {
  const [form, setForm]     = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await adminLogin(form)
      localStorage.setItem('admin_token', res.data.token)
      toast.success('Welcome back!')
      navigate('/admin')
    } catch {
      toast.error('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width:'100%', padding:'13px 16px',
    background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)',
    borderRadius:10, color:'#f0f0f8', fontSize:15, fontFamily:'DM Sans, sans-serif',
    outline:'none',
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', padding:'2rem' }}>
      <motion.div
        initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
        style={{ width:'100%', maxWidth:400 }}
      >
        <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
          <div style={{ fontFamily:'Syne, sans-serif', fontSize:28, fontWeight:800, color:'#7effd4', marginBottom:'0.5rem' }}>DM.</div>
          <div style={{ fontSize:14, color:'#808099' }}>Admin Panel — Portfolio CMS</div>
        </div>

        <div className="card" style={{ padding:'2.5rem' }}>
          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
            <div>
              <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:6 }}>Email</label>
              <input type="email" placeholder="admin@email.com" value={form.email}
                onChange={e => setForm({...form, email:e.target.value})}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor='rgba(126,255,212,0.4)'}
                onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.1)'}
              />
            </div>
            <div>
              <label style={{ fontSize:12, color:'#606080', display:'block', marginBottom:6 }}>Password</label>
              <input type="password" placeholder="••••••••" value={form.password}
                onChange={e => setForm({...form, password:e.target.value})}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor='rgba(126,255,212,0.4)'}
                onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.1)'}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width:'100%', justifyContent:'center', marginTop:'0.5rem' }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
        </div>

        <p style={{ textAlign:'center', fontSize:12, color:'#404060', marginTop:'1.5rem' }}>
          Set credentials in backend <code style={{ color:'#7effd4' }}>.env</code> file
        </p>
      </motion.div>
    </div>
  )
}
