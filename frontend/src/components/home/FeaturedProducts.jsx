import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarProductos } from '../../api/productos'
import ProductoCard from '../ProductoCard'

export default function FeaturedProducts() {
  const [productos, setProductos] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    listarProductos()
      .then(data => setProductos(data.slice(0, 3)))
      .catch(e => setError(e.message))
  }, [])

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-amber-600 uppercase tracking-wider mb-3">
            Nuestro catálogo
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Productos destacados
          </h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Paneles, inversores y baterías de las mejores marcas para tu instalación.
          </p>
        </div>

        {error && (
          <p className="bg-red-100 text-red-700 p-4 rounded text-center mb-6">
            Error: {error}
          </p>
        )}

        {!error && productos.length === 0 && (
          <p className="text-center text-gray-500">Cargando productos...</p>
        )}

        {productos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map(p => (
              <ProductoCard key={p.id} producto={p} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/productos"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Ver toda la tienda
          </Link>
        </div>
      </div>
    </section>
  )
}
