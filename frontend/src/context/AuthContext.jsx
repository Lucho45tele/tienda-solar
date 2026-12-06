import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('sunsource_token')
    if (token) {
      api.get('/auth/me')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('sunsource_token')
        })
        .finally(() => setCargando(false))
    } else {
      setCargando(false)
    }
  }, [])

  async function login(email, password) {
    const formData = new URLSearchParams()
    formData.append('username', email)
    formData.append('password', password)

    const { data } = await api.post('/auth/login', formData)
    localStorage.setItem('sunsource_token', data.access_token)
    
    const userRes = await api.get('/auth/me')
    setUser(userRes.data)
    return userRes.data
  }

  function logout() {
    localStorage.removeItem('sunsource_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, cargando }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
