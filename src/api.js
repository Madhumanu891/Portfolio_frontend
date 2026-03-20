import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
})

// Attach JWT token to every request if present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('admin_token')
      window.location.href = '/admin/login'
    }
    return Promise.reject(err)
  }
)

export const getProjects   = ()       => API.get('/projects')
export const getProject    = (id)     => API.get(`/projects/${id}`)
export const createProject = (data)   => API.post('/projects', data)
export const updateProject = (id, d)  => API.put(`/projects/${id}`, d)
export const deleteProject = (id)     => API.delete(`/projects/${id}`)

export const getSkills     = ()       => API.get('/skills')
export const createSkill   = (data)   => API.post('/skills', data)
export const deleteSkill   = (id)     => API.delete(`/skills/${id}`)

export const getExperience = ()       => API.get('/experience')

export const sendContact   = (data)   => API.post('/contact', data)
export const getMessages   = ()       => API.get('/contact')
export const markRead      = (id)     => API.patch(`/contact/${id}/read`)

export const adminLogin    = (data)   => API.post('/admin/login', data)
export const verifyToken   = ()       => API.get('/admin/verify')
export const seedDB        = ()       => API.post('/admin/seed')

export default API
