
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://tienda-solar-1e6a2015.fastapicloud.dev', // <--- FORZAMOS LA URL AQUÍ
});
// Interceptor: añade el token a cada petición si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sunsource_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
