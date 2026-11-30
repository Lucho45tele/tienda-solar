export default function Benefits() {
  const beneficios = [
    {
      icono: "💰",
      titulo: "Ahorro garantizado",
      desc: "Reduce tu factura eléctrica hasta un 70% desde el primer mes. Tu inversión se paga sola."
    },
    {
      icono: "🌱",
      titulo: "Energía 100% limpia",
      desc: "Contribuye al cuidado del planeta. Energía renovable, silenciosa y sin emisiones."
    },
    {
      icono: "🛠️",
      titulo: "Instalación profesional",
      desc: "Equipo certificado. Nos encargamos de todo: diseño, permisos, instalación y mantenimiento."
    }
  ]

  return (
    <section className="bg-white py-20 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            ¿Por qué pasarte a la energía solar?
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            No solo vendemos paneles, vendemos independencia energética y tranquilidad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {beneficios.map((b, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-md transition-shadow">
              <div className="text-5xl mb-6">{b.icono}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{b.titulo}</h3>
              <p className="text-gray-600 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
