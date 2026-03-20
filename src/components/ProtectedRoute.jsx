import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { verifyToken } from '../api'

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) { setStatus('denied'); return }
    verifyToken()
      .then(() => setStatus('ok'))
      .catch(() => setStatus('denied'))
  }, [])

  if (status === 'loading') return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="spinner" />
    </div>
  )
  if (status === 'denied') return <Navigate to="/admin/login" replace />
  return children
}
