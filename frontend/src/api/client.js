import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Interceptor: añade el token a cada petición si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sunsource_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;