
import axios from 'axios'

const PRODUCTION_API = 'https://labcare-backend-qzwh.onrender.com/api'
const DEMO_API = 'https://labcare-demo-backend.onrender.com/api'

const api = axios.create({
  baseURL: PRODUCTION_API,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('labcare_token')
    const storedUser = localStorage.getItem('labcare_user')

    let user = null

    try {
      user = storedUser ? JSON.parse(storedUser) : null
    } catch {
      user = null
    }

    // Route demo users to the isolated demo backend
    config.baseURL =
      user?.role === 'demo' ? DEMO_API : PRODUCTION_API

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Used only to start a demo session
export const demoApi = axios.create({
  baseURL: DEMO_API,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
