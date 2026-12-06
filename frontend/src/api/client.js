import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:8000',
})

// Interceptor: añade el token a cada petición si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sunsource_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
