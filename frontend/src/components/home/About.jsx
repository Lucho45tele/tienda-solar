import landingImg from '../../assets/landing.jpg'

export default function About() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Foto */}
        <div className="order-2 md:order-1">
          <img
            src={landingImg}
            alt="Nuestro equipo instalando paneles solares"
            className="w-full aspect-square object-cover rounded-2xl shadow-xl"
          />
        </div>

        {/* Texto */}
        <div className="order-1 md:order-2">
          <span className="inline-block text-sm font-semibold text-amber-600 uppercase tracking-wider mb-3">
            Sobre nosotros
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Energía limpia, instalada por gente que sabe
          </h2>
          <p className="mt-6 text-gray-600 leading-relaxed">
            Somos un equipo especializado en sistemas fotovoltaicos. Llevamos años
            ayudando a hogares y empresas a reducir su factura eléctrica y apostar
            por un futuro más limpio.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            No solo vendemos paneles: diseñamos, instalamos y damos mantenimiento
            a cada sistema como si fuera para nuestra propia casa.
          </p>

          <ul className="mt-8 space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-amber-500 text-xl">✓</span>
              <span className="text-gray-700">Asesoría personalizada sin compromiso</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-500 text-xl">✓</span>
              <span className="text-gray-700">Instalación certificada y con garantía</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-500 text-xl">✓</span>
              <span className="text-gray-700">Soporte post-instalación real</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
