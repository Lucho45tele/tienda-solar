import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-400 via-orange-500 to-sky-600">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div className="text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Energía solar para tu hogar y tu empresa
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-lg">
            Venta e instalación de sistemas fotovoltaicos. Reduce tu factura eléctrica y apuesta por energía limpia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/productos"
              className="bg-white text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Ver tienda
            </Link>
            <Link
              to="/instalacion"
              className="bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Solicitar instalación
            </Link>
          </div>
        </div>

        <div className="hidden md:flex justify-center">
          <div className="w-full max-w-sm aspect-square rounded-2xl bg-white/20 backdrop-blur flex flex-col items-center justify-center text-white text-center p-8">
            <div className="text-8xl">☀️</div>
            <p className="mt-4 text-sm text-white/80">
              Espacio para foto de presentación
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
