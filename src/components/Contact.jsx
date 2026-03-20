import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { sendContact } from '../api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error('Please fill in all fields')
      return
    }
    setLoading(true)
    try {
      await sendContact(form)
      toast.success('Message sent! I\'ll get back to you soon 🚀')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      toast.error('Failed to send. Please try email directly.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)',
    borderRadius: 10, color: '#f0f0f8', fontSize: 14, fontFamily: 'DM Sans, sans-serif',
    outline: 'none', transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-label">Get in touch</div>
          <div className="section-title">Let's Work Together</div>
          <p style={{ fontSize: 16, color: '#808099', marginTop: '1rem', maxWidth: 480 }}>
            Open to frontend, full-stack, and MERN roles. Based in India — available immediately.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '3rem', alignItems: 'start' }}>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
          >
            {[
              { label: 'Email', value: 'dhanavenimadhu24@gmail.com', href: 'mailto:dhanavenimadhu24@gmail.com' },
              { label: 'Phone', value: '+91 7993113183', href: 'tel:+917993113183' },
              { label: 'Location', value: 'Hyderabad, India', href: null },
            ].map(item => (
              <div key={item.label} className="card" style={{ padding: '1.25rem 1.5rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: 11, color: '#606080', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>{item.label}</div>
                {item.href
                  ? <a href={item.href} style={{ fontSize: 14, color: '#7effd4', fontWeight: 500 }}>{item.value}</a>
                  : <div style={{ fontSize: 14, color: '#a0a0c0' }}>{item.value}</div>
                }
              </div>
            ))}

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              {[
                { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'in' },
                { label: 'GitHub',   href: 'https://github.com',   icon: '<>' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px',
                  border: '1px solid rgba(255,255,255,0.09)', borderRadius: 10,
                  fontSize: 13, color: '#a0a0c0', transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(126,255,212,0.3)'; e.currentTarget.style.color = '#7effd4' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'; e.currentTarget.style.color = '#a0a0c0' }}
                >
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 11 }}>{s.icon}</span> {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: 12, color: '#606080', display: 'block', marginBottom: 6 }}>Name</label>
                <input name="name" value={form.name} onChange={handle} placeholder="Your name" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(126,255,212,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#606080', display: 'block', marginBottom: 6 }}>Email</label>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="your@email.com" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(126,255,212,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
                />
              </div>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#606080', display: 'block', marginBottom: 6 }}>Subject</label>
              <input name="subject" value={form.subject} onChange={handle} placeholder="Job opportunity / Collaboration" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(126,255,212,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#606080', display: 'block', marginBottom: 6 }}>Message</label>
              <textarea name="message" value={form.message} onChange={handle} placeholder="Tell me about the role or project..." rows={5}
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }}
                onFocus={e => e.target.style.borderColor = 'rgba(126,255,212,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message →'}
            </button>
          </motion.form>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 16, fontWeight: 700, color: '#7effd4' }}>DM.</span>
          <span style={{ fontSize: 12, color: '#404060' }}>© 2026 Dhanaveni Madhu · Built with MERN Stack</span>
        </div>
      </div>
    </section>
  )
}
