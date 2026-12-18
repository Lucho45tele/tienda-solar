import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarSolicitudes, actualizarEstadoSolicitud, eliminarSolicitud } from '../api/solicitudes'

const COLORES_ESTADO = {
  pendiente: 'bg-amber-100 text-amber-800 border-amber-200',
  en_proceso: 'bg-blue-100 text-blue-800 border-blue-200',
  completada: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelada: 'bg-red-100 text-red-800 border-red-200',
}

export default function AdminSolicitudesPage() {
  const [solicitudes, setSolicitudes] = useState([])
  const [filtro, setFiltro] = useState('todas')
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(true)

  const [seleccionada, setSeleccionada] = useState(null)

  useEffect(() => {
    cargarSolicitudes()
  }, [])

  async function cargarSolicitudes() {
    try {
      const data = await listarSolicitudes()
      setSolicitudes(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  async function handleCambiarEstado(id, nuevoEstado) {
    try {
      const actualizada = await actualizarEstadoSolicitud(id, nuevoEstado)
      setSolicitudes(prev => prev.map(s => s.id === id ? actualizada : s))
      if (seleccionada && seleccionada.id === id) setSeleccionada(actualizada)
    } catch (err) {
      alert("Error al cambiar estado: " + err.message)
    }
  }

  async function handleEliminar(id) {
    if (!window.confirm('¿Seguro que quieres eliminar esta solicitud permanentemente?')) return
    try {
      await eliminarSolicitud(id)
      setSolicitudes(prev => prev.filter(s => s.id !== id))
      if (seleccionada && seleccionada.id === id) setSeleccionada(null)
    } catch (err) {
      alert("Error al eliminar: " + err.message)
    }
  }

  function formatearFecha(fechaISO) {
    return new Date(fechaISO).toLocaleDateString('es-ES', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  const solicitudesFiltradas = solicitudes.filter(s =>
    filtro === 'todas' ? true : s.estado === filtro
  )

  if (cargando) return <p className="text-center py-20 text-gray-500">Cargando solicitudes...</p>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Solicitudes de Instalación</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Gestiona los clientes interesados en tus servicios.</p>
        </div>
        <Link
          to="/admin/productos"
          className="w-full md:w-auto text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition text-sm"
        >
          ← Volver a Productos
        </Link>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

      <div className="flex flex-wrap gap-2 mb-6">
        {['todas', 'pendiente', 'en_proceso', 'completada', 'cancelada'].map(f => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
              filtro === f
                ? 'bg-gray-900 text-white shadow'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {f.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* ===== VISTA ESCRITORIO / TABLET: tabla ===== */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[720px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-4 text-sm font-semibold text-gray-900">Fecha</th>
                <th className="px-4 py-4 text-sm font-semibold text-gray-900">Cliente</th>
                <th className="px-4 py-4 text-sm font-semibold text-gray-900">Contacto</th>
                <th className="px-4 py-4 text-sm font-semibold text-gray-900 text-center">Cambiar Estado</th>
                <th className="px-4 py-4 text-sm font-semibold text-gray-900 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {solicitudesFiltradas.map(sol => (
                <tr key={sol.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">{formatearFecha(sol.created_at)}</td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-gray-900">{sol.nombre}</p>
                    <p className="text-sm text-gray-500">📍 {sol.ciudad}</p>
                  </td>
                  <td className="px-4 py-4 text-sm">
                    <p className="text-gray-900">📞 {sol.telefono}</p>
                    <p className="text-gray-500">✉️ {sol.email}</p>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <select
                      value={sol.estado}
                      onChange={(e) => handleCambiarEstado(sol.id, e.target.value)}
                      className={`text-sm font-medium rounded-full px-3 py-1 border outline-none cursor-pointer appearance-none text-center ${COLORES_ESTADO[sol.estado]}`}
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="en_proceso">En Proceso</option>
                      <option value="completada">Completada</option>
                      <option value="cancelada">Cancelada</option>
                    </select>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex flex-wrap items-center justify-end gap-3">
                      <button
                        onClick={() => setSeleccionada(sol)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap"
                      >
                        Ver Ficha
                      </button>
                      <span className="text-gray-300">|</span>
                      <button
                        onClick={() => handleEliminar(sol.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Eliminar solicitud"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {solicitudesFiltradas.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    No hay solicitudes con este filtro.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== VISTA MÓVIL: tarjetas ===== */}
      <div className="md:hidden space-y-4">
        {solicitudesFiltradas.length === 0 && (
          <p className="text-center text-gray-500 py-8">No hay solicitudes con este filtro.</p>
        )}

        {solicitudesFiltradas.map(sol => (
          <div key={sol.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-start gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-gray-900 break-words">{sol.nombre}</p>
                <p className="text-sm text-gray-500">📍 {sol.ciudad}</p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
                {formatearFecha(sol.created_at)}
              </span>
            </div>

            <div className="mt-3 text-sm space-y-1">
              <p className="text-gray-900 break-all">📞 {sol.telefono}</p>
              <p className="text-gray-500 break-all">✉️ {sol.email}</p>
            </div>

            <div className="mt-4">
              <label className="block text-xs text-gray-500 uppercase font-semibold mb-1">Estado</label>
              <select
                value={sol.estado}
                onChange={(e) => handleCambiarEstado(sol.id, e.target.value)}
                className={`w-full text-sm font-medium rounded-lg px-3 py-2 border outline-none cursor-pointer text-center ${COLORES_ESTADO[sol.estado]}`}
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_proceso">En Proceso</option>
                <option value="completada">Completada</option>
                <option value="cancelada">Cancelada</option>
              </select>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setSeleccionada(sol)}
                className="flex-1 text-center text-sm font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-2 rounded-lg transition"
              >
                Ver Ficha
              </button>
              <button
                onClick={() => handleEliminar(sol.id)}
                className="flex-1 text-center text-sm font-semibold bg-red-50 text-red-700 hover:bg-red-100 px-3 py-2 rounded-lg transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== MODAL FICHA ===== */}
      {seleccionada && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
              <h3 className="text-lg font-bold text-gray-900">Ficha de Solicitud #{seleccionada.id}</h3>
              <button onClick={() => setSeleccionada(null)} className="text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Cliente</p><p className="font-medium break-words">{seleccionada.nombre}</p></div>
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Fecha</p><p className="text-sm">{formatearFecha(seleccionada.created_at)}</p></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Teléfono</p><p className="text-sm break-all">{seleccionada.telefono}</p></div>
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Email</p><p className="text-sm break-all">{seleccionada.email}</p></div>
              </div>
              <div><p className="text-xs text-gray-500 uppercase font-semibold">Dirección de instalación</p><p className="text-sm break-words">{seleccionada.direccion}, {seleccionada.ciudad}</p></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Tipo Instalación</p><p className="text-sm capitalize">{seleccionada.tipo_instalacion}</p></div>
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Tipo Techo</p><p className="text-sm capitalize">{seleccionada.tipo_techo || 'No especificado'}</p></div>
                <div><p className="text-xs text-gray-500 uppercase font-semibold">Consumo</p><p className="text-sm">{seleccionada.consumo_mensual_kwh ? `${seleccionada.consumo_mensual_kwh} kWh` : 'No espec.'}</p></div>
              </div>
              <div><p className="text-xs text-gray-500 uppercase font-semibold">Mensaje adicional</p><p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 mt-1 whitespace-pre-wrap break-words">{seleccionada.mensaje || 'El cliente no dejó ningún mensaje.'}</p></div>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-wrap gap-3 justify-between items-center shrink-0">
              <button
                onClick={() => handleEliminar(seleccionada.id)}
                className="text-sm font-medium text-red-600 hover:text-red-800"
              >
                Eliminar Solicitud
              </button>
              <button
                onClick={() => setSeleccionada(null)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition"
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}