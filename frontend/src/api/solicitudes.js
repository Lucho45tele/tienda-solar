import { api } from './client'

export async function crearSolicitudInstalacion(payload) {
  const { data } = await api.post('/solicitudes-instalacion', payload)
  return data
}
