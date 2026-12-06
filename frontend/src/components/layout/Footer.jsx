import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg">☀️ SunSource</h3>
          <p className="text-sm mt-2 text-gray-400">
            Venta e instalación de sistemas fotovoltaicos.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Contacto</h4>
          <p className="text-sm">lucho45tele@gmail.com</p>
          <p className="text-sm">+53 5559 1747</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Enlaces</h4>
          <ul className="text-sm space-y-1">
            <li><Link to="/productos" className="hover:text-white">Tienda</Link></li>
            <li><Link to="/instalacion" className="hover:text-white">Solicitar instalación</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} SunSource. Todos los derechos reservados.
      </div>
    </footer>
  )
}
