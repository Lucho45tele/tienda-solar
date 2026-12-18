import { Link } from 'react-router-dom'
import homeImg from '../../assets/home.jpg'

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gray-950 bg-contain bg-no-repeat bg-center md:bg-cover"
      style={{ backgroundImage: `url(${homeImg})` }}
    >
      {/* Capa oscura para que el texto blanco se lea sobre la foto */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-20 md:py-32">
        <div className="max-w-2xl text-white">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Bienvenido a SunSource
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-white/90">
            Venta e instalación de sistemas fotovoltaicos. Reduce tu factura
            eléctrica y apuesta por energía limpia.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap gap-4">
            <Link
              to="/productos"
              className="bg-white text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Ver tienda
            </Link>
            <Link
              to="/instalacion"
              className="bg-amber-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-amber-600 transition"
            >
              Solicitar instalación
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}