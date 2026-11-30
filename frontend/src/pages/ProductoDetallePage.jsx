import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { obtenerProducto } from '../api/productos'

export default function ProductoDetallePage() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    setError(null)
    setProducto(null)
    obtenerProducto(id)
      .then(setProducto)
      .catch(e => setError(e.message))
  }, [id])

  if (error) return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link to="/productos" className="text-blue-600 hover:underline text-sm">
        ← Volver al catálogo
      </Link>
      <p className="bg-red-100 text-red-700 p-4 rounded mt-4">Error: {error}</p>
    </div>
  )
  
  if (!producto) return <p className="text-gray-500 text-center py-20">Cargando...</p>

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link to="/productos" className="text-blue-600 hover:underline text-sm">
        ← Volver al catálogo
      </Link>
      
      <div className="mt-6 grid md:grid-cols-2 gap-10">
        {/* Imagen */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden aspect-square flex items-center justify-center">
          {producto.imagen_url ? (
            <img 
              src={producto.imagen_url} 
              alt={producto.nombre} 
              className="w-full h-full object-cover" 
            />
          ) : (
            <span className="text-9xl text-gray-200">☀️</span>
          )}
        </div>

        {/* Detalles */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{producto.nombre}</h1>
          {producto.modelo && (
            <p className="text-lg text-gray-500 mt-2">Modelo: {producto.modelo}</p>
          )}
          <p className="text-4xl font-bold text-gray-900 mt-6">${producto.precio}</p>
          
          {producto.descripcion && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{producto.descripcion}</p>
            </div>
          )}

          <div className="mt-10">
            <Link
              to="/instalacion"
              className="block text-center bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-lg transition"
            >
              Solicitar instalación con este equipo
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
