import { useEffect, useState } from 'react'
import { listarProductos, subirImagenProducto, eliminarImagenProducto } from '../api/productos'

export default function AdminProductosPage() {
  const [productos, setProductos] = useState([])
  const [error, setError] = useState(null)
  const [subiendoId, setSubiendoId] = useState(null)

  // Cargar productos al entrar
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

  async function handleSubirImagen(e, productoId) {
    const file = e.target.files[0]
    if (!file) return

    setSubiendoId(productoId)
    setError(null)

    try {
      const productoActualizado = await subirImagenProducto(productoId, file)
      // Actualizamos la lista local con el producto modificado
      setProductos(prev => prev.map(p => p.id === productoId ? productoActualizado : p))
    } catch (err) {
      setError(`Error al subir imagen: ${err.message}`)
    } finally {
      setSubiendoId(null)
      // Limpiamos el input file para permitir subir otra vez el mismo archivo
      e.target.value = null
    }
  }

  async function handleEliminarImagen(productoId) {
    if (!window.confirm('¿Seguro que quieres eliminar esta imagen?')) return

    setSubiendoId(productoId)
    setError(null)

    try {
      const productoActualizado = await eliminarImagenProducto(productoId)
      setProductos(prev => prev.map(p => p.id === productoId ? productoActualizado : p))
    } catch (err) {
      setError(`Error al eliminar imagen: ${err.message}`)
    } finally {
      setSubiendoId(null)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestión de Imágenes</h1>
      <p className="text-gray-600 mb-8">Sube o elimina imágenes para los productos de la tienda.</p>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-sm font-semibold text-gray-900">Producto</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-900">Imagen Actual</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-900 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {productos.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">{p.nombre}</p>
                  <p className="text-sm text-gray-500">ID: {p.id}</p>
                </td>
                <td className="px-6 py-4">
                  {p.imagen_url ? (
                    <img 
                      src={p.imagen_url} 
                      alt={p.nombre} 
                      className="w-20 h-20 object-cover rounded shadow-sm border border-gray-200" 
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-2xl border border-gray-200">
                      ☀️
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    {/* Botón para subir/reemplazar imagen */}
                    <label className={`cursor-pointer bg-amber-50 hover:bg-amber-100 text-amber-700 font-medium py-2 px-4 rounded-lg border border-amber-200 transition ${subiendoId === p.id ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      {subiendoId === p.id ? 'Subiendo...' : (p.imagen_url ? 'Cambiar Foto' : 'Subir Foto')}
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleSubirImagen(e, p.id)}
                        disabled={subiendoId === p.id}
                        className="hidden" 
                      />
                    </label>

                    {/* Botón para eliminar */}
                    {p.imagen_url && (
                      <button 
                        onClick={() => handleEliminarImagen(p.id)}
                        disabled={subiendoId === p.id}
                        className="bg-red-50 hover:bg-red-100 text-red-600 font-medium py-2 px-4 rounded-lg border border-red-200 transition disabled:opacity-50"
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {productos.length === 0 && (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                  No hay productos en la base de datos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
