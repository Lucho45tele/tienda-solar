import { api } from './client'

export async function listarProductos() {
  const { data } = await api.get('/productos')
  return data
}

export async function obtenerProducto(id) {
  const { data } = await api.get(`/productos/${id}`)
  return data
}

export async function crearProducto(payload) {
  const { data } = await api.post('/productos', payload)
  return data
}

export async function actualizarProducto(id, payload) {
  const { data } = await api.put(`/productos/${id}`, payload)
  return data
}

export async function eliminarProducto(id) {
  const { data } = await api.delete(`/productos/${id}`)
  return data
}

export async function subirImagenProducto(id, file) {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post(`/productos/${id}/imagen`, formData)
  return data
}

export async function eliminarImagenProducto(id) {
  const { data } = await api.delete(`/productos/${id}/imagen`)
  return data
}
