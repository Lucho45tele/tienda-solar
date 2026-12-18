import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  listarProductos, crearProducto, actualizarProducto, eliminarProducto,
  subirImagenProducto, eliminarImagenProducto
} from '../api/productos'

const formInicial = { nombre: '', modelo: '', descripcion: '', precio: '' }

export default function AdminProductosPage() {
  const [productos, setProductos] = useState([])
  const [error, setError] = useState(null)
  const [cargandoAccion, setCargandoAccion] = useState(false)

  const [modalAbierto, setModalAbierto] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState(formInicial)

  useEffect(() => {
    cargarProductos()
  }, [])

  async function cargarProductos() {
    try {
      const data = await listarProductos()
      setProductos(data)
    } catch (err) {
      setError(err.message)
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function abrirCrear() {
    setEditandoId(null)
    setForm(formInicial)
    setModalAbierto(true)
  }

  function abrirEditar(prod) {
    setEditandoId(prod.id)
    setForm({
      nombre: prod.nombre,
      modelo: prod.modelo || '',
      descripcion: prod.descripcion || '',
      precio: prod.precio.toString()
    })
    setModalAbierto(true)
  }

  async function guardarProducto(e) {
    e.preventDefault()
    setCargandoAccion(true)
    setError(null)

    const payload = {
      ...form,
      precio: Number(form.precio),
      modelo: form.modelo || null,
      descripcion: form.descripcion || null,
    }

    try {
      if (editandoId) {
        const actualizado = await actualizarProducto(editandoId, payload)
        setProductos(prev => prev.map(p => p.id === editandoId ? actualizado : p))
      } else {
        const nuevo = await crearProducto(payload)
        setProductos(prev => [...prev, nuevo])
      }
      setModalAbierto(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargandoAccion(false)
    }
  }

  async function handleEliminar(id) {
    if (!window.confirm('¿Seguro que quieres eliminar este producto? Esta acción no se puede deshacer.')) return
    setCargandoAccion(true)
    try {
      await eliminarProducto(id)
      setProductos(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      setError(err.message)
    } finally {
      setCargandoAccion(false)
    }
  }

  async function handleSubirImagen(e, productoId) {
    const file = e.target.files[0]
    if (!file) return
    setCargandoAccion(true)
    try {
      const prodActualizado = await subirImagenProducto(productoId, file)
      setProductos(prev => prev.map(p => p.id === productoId ? prodActualizado : p))
    } catch (err) {
      setError(err.message)
    } finally {
      setCargandoAccion(false)
      e.target.value = null
    }
  }

  async function handleEliminarImagen(productoId) {
    if (!window.confirm('¿Eliminar esta imagen?')) return
    setCargandoAccion(true)
    try {
      const prodActualizado = await eliminarImagenProducto(productoId)
      setProductos(prev => prev.map(p => p.id === productoId ? prodActualizado : p))
    } catch (err) {
      setError(err.message)
    } finally {
      setCargandoAccion(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Panel de Productos</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Gestiona el inventario y las imágenes de tu tienda.</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <Link
            to="/admin/solicitudes"
            className="flex-1 md:flex-none text-center bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-2 px-4 rounded-lg transition text-sm"
          >
            Ver Solicitudes →
          </Link>
          <button
            onClick={abrirCrear}
            className="flex-1 md:flex-none bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            + Nuevo Producto
          </button>
        </div>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

      {/* ===== VISTA ESCRITORIO / TABLET: tabla ===== */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[640px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-900">Foto</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-900">Producto</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-900">Precio</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productos.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex items-center justify-center relative group">
                      {p.imagen_url ? (
                        <>
                          <img src={p.imagen_url} alt={p.nombre} className="w-full h-full object-cover" />
                          <button
                            onClick={() => handleEliminarImagen(p.id)}
                            className="absolute inset-0 bg-red-600/80 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
                          >
                            Borrar
                          </button>
                        </>
                      ) : (
                        <span className="text-gray-400 text-xl">☀️</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-gray-900">{p.nombre}</p>
                    <p className="text-sm text-gray-500">{p.modelo}</p>
                  </td>
                  <td className="px-4 py-4 font-bold text-gray-900">${p.precio}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex flex-wrap justify-end items-center gap-2">
                      <label className="cursor-pointer text-sm text-blue-600 hover:underline whitespace-nowrap">
                        {p.imagen_url ? 'Cambiar Foto' : 'Subir Foto'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleSubirImagen(e, p.id)}
                          disabled={cargandoAccion}
                        />
                      </label>
                      <span className="text-gray-300">|</span>
                      <button
                        onClick={() => abrirEditar(p)}
                        className="text-sm text-gray-600 hover:text-gray-900 font-medium whitespace-nowrap"
                      >
                        Editar
                      </button>
                      <span className="text-gray-300">|</span>
                      <button
                        onClick={() => handleEliminar(p.id)}
                        className="text-sm text-red-600 hover:text-red-800 font-medium whitespace-nowrap"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== VISTA MÓVIL: tarjetas ===== */}
      <div className="md:hidden space-y-4">
        {productos.length === 0 && (
          <p className="text-center text-gray-500 py-8">No hay productos todavía.</p>
        )}

        {productos.map(p => (
          <div key={p.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex gap-4">
              <div className="w-20 h-20 shrink-0 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
                {p.imagen_url ? (
                  <img src={p.imagen_url} alt={p.nombre} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-2xl">☀️</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 break-words">{p.nombre}</h3>
                {p.modelo && <p className="text-sm text-gray-500 break-words">{p.modelo}</p>}
                <p className="font-bold text-gray-900 mt-1">${p.precio}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <label className="flex-1 text-center cursor-pointer text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-2 rounded-lg transition">
                {p.imagen_url ? 'Cambiar Foto' : 'Subir Foto'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleSubirImagen(e, p.id)}
                  disabled={cargandoAccion}
                />
              </label>

              {p.imagen_url && (
                <button
                  onClick={() => handleEliminarImagen(p.id)}
                  className="flex-1 text-center text-sm font-medium bg-amber-50 text-amber-700 hover:bg-amber-100 px-3 py-2 rounded-lg transition"
                >
                  Quitar Foto
                </button>
              )}
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              <button
                onClick={() => abrirEditar(p)}
                className="flex-1 text-center text-sm font-semibold bg-gray-100 text-gray-800 hover:bg-gray-200 px-3 py-2 rounded-lg transition"
              >
                Editar
              </button>
              <button
                onClick={() => handleEliminar(p.id)}
                className="flex-1 text-center text-sm font-semibold bg-red-50 text-red-700 hover:bg-red-100 px-3 py-2 rounded-lg transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== MODAL CREAR / EDITAR ===== */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center shrink-0">
              <h3 className="text-lg font-bold text-gray-900">{editandoId ? 'Editar Producto' : 'Nuevo Producto'}</h3>
              <button onClick={() => setModalAbierto(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">&times;</button>
            </div>
            <form onSubmit={guardarProducto} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del producto *</label>
                <input required type="text" name="nombre" value={form.nombre} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                <input type="text" name="modelo" value={form.modelo} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Precio ($) *</label>
                <input required type="number" step="0.01" min="0" name="precio" value={form.precio} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows="3" className="input resize-none"></textarea>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setModalAbierto(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 rounded-lg transition">Cancelar</button>
                <button type="submit" disabled={cargandoAccion} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50">
                  {cargandoAccion ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}