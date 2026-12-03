import { api } from './client'

export async function crearSolicitudInstalacion(payload) {
  const { data } = await api.post('/solicitudes-instalacion', payload)
  return data
}

export async function listarSolicitudes() {
  const { data } = await api.get('/solicitudes-instalacion')
  return data
}

export async function actualizarEstadoSolicitud(id, estado) {
  const { data } = await api.patch(`/solicitudes-instalacion/${id}/estado`, { estado })
  return data
}

export async function eliminarSolicitud(id) {
  const { data } = await api.delete(`/solicitudes-instalacion/${id}`)
  return data
}
