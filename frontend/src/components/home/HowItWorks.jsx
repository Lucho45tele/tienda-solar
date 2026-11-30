export default function HowItWorks() {
  const pasos = [
    { num: "1", titulo: "Solicitas tu cotización", desc: "Nos cuentas tu consumo y tus necesidades a través de nuestra web." },
    { num: "2", titulo: "Evaluamos tu caso", desc: "Analizamos tu techo y diseñamos el sistema perfecto para ti." },
    { num: "3", titulo: "Instalamos", desc: "Nuestro equipo certificado realiza la instalación en tiempo récord." },
    { num: "4", titulo: "Empiezas a ahorrar", desc: "Disfruta de tu propia energía limpia y olvídate de las facturas altas." }
  ]

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            ¿Cómo funciona el proceso?
          </h2>
          <p className="mt-4 text-gray-600">De la idea a la instalación en 4 simples pasos.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {pasos.map((p, i) => (
            <div key={i} className="relative z-10 text-center">
              <div className="w-16 h-16 bg-amber-500 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/30">
                {p.num}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{p.titulo}</h3>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
