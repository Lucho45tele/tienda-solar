import { Link } from 'react-router-dom'

export default function CtaFinal() {
  return (
    <section className="bg-amber-500">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          ¿Listo para empezar a ahorrar?
        </h2>
        <p className="text-amber-50 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Únete a las familias y empresas que ya generan su propia energía. 
          Te hacemos un estudio sin compromiso.
        </p>
        <Link
          to="/instalacion"
          className="inline-block bg-gray-900 hover:bg-gray-800 text-white font-bold text-lg px-10 py-4 rounded-lg shadow-xl transition-transform hover:-translate-y-1"
        >
          Solicitar cotización gratis
        </Link>
      </div>
    </section>
  )
}
