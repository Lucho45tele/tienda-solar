import { Link } from 'react-router-dom'

export default function ProductoCard({ producto }) {
  return (
    <Link
      to={`/productos/${producto.id}`}
      className="block bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
    >
      {/* Imagen del producto */}
      <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
        {producto.imagen_url ? (
          <img
            src={producto.imagen_url}
            alt={producto.nombre}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-6xl text-gray-300">☀️</span>
        )}
      </div>

      {/* Información */}
      <div className="p-5 flex-1 flex flex-col">
        <h2 className="font-semibold text-lg text-gray-900">{producto.nombre}</h2>
        {producto.modelo && (
          <p className="text-sm text-gray-500 mt-1">{producto.modelo}</p>
        )}
        <div className="mt-auto pt-4">
          <p className="text-2xl font-bold text-gray-900">${producto.precio}</p>
        </div>
      </div>
    </Link>
  )
}
