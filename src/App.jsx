import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Cursor from './components/Cursor'

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#14141f',
            color: '#f0f0f8',
            border: '1px solid rgba(255,255,255,0.1)',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#7effd4', secondary: '#070710' } },
          error:   { iconTheme: { primary: '#ff6b6b', secondary: '#070710' } },
        }}
      />
      <Routes>
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/projects" element={<><Navbar /><Projects /></>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute><AdminDashboard /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}
