import { useState } from 'react'
import { crearSolicitudInstalacion } from '../api/solicitudes'

const initialForm = {
  nombre: '',
  email: '',
  telefono: '',
  direccion: '',
  ciudad: '',
  tipo_instalacion: 'residencial',
  consumo_mensual_kwh: '',
  tipo_techo: '',
  mensaje: '',
}

export default function InstalacionPage() {
  const [form, setForm] = useState(initialForm)
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(null)
  const [error, setError] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setEnviando(true)
    setError(null)
    setExito(null)

    const payload = {
      ...form,
      consumo_mensual_kwh: form.consumo_mensual_kwh === ''
        ? null
        : Number(form.consumo_mensual_kwh),
      tipo_techo: form.tipo_techo === '' ? null : form.tipo_techo,
      mensaje: form.mensaje === '' ? null : form.mensaje,
    }

    try {
      const data = await crearSolicitudInstalacion(payload)
      setExito(data)
      setForm(initialForm)
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  if (exito) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-2xl font-bold text-emerald-900">
            ¡Solicitud enviada!
          </h1>
          <p className="mt-3 text-emerald-800">
            Gracias, <strong>{exito.nombre}</strong>. Tu solicitud #{exito.id} fue recibida.
            Nos pondremos en contacto pronto en <strong>{exito.email}</strong>.
          </p>
          <button
            onClick={() => setExito(null)}
            className="mt-6 text-emerald-700 underline hover:no-underline"
          >
            Enviar otra solicitud
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Solicitar instalación</h1>
      <p className="mt-2 text-gray-600">
        Cuéntanos sobre tu proyecto y te contactaremos para una evaluación.
      </p>
      <p className="mt-1 text-sm text-gray-500">
        Los campos con <span className="text-red-500 font-semibold">*</span> son obligatorios.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">

        {/* SECCIÓN: Tus datos de contacto */}
        <fieldset className="space-y-5">
          <legend className="text-lg font-semibold text-gray-900 mb-1 pb-2 border-b border-gray-200 w-full">
            Tus datos de contacto
          </legend>

          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Nombre completo" required>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                placeholder="Ej: Juan Pérez"
                className="input"
              />
            </Field>
            <Field label="Email" required>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
                className="input"
              />
            </Field>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Teléfono" required>
              <input
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                required
                placeholder="+53 5555 5555"
                className="input"
              />
            </Field>
            <Field label="Ciudad" required>
              <input
                type="text"
                name="ciudad"
                value={form.ciudad}
                onChange={handleChange}
                required
                placeholder="Ej: La Habana"
                className="input"
              />
            </Field>
          </div>
        </fieldset>

        {/* SECCIÓN: Dirección de instalación */}
        <fieldset className="space-y-5">
          <legend className="text-lg font-semibold text-gray-900 mb-1 pb-2 border-b border-gray-200 w-full">
            Dirección de instalación
          </legend>

          <Field label="Dirección completa" required>
            <input
              type="text"
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              required
              placeholder="Calle, número, entre calles, referencia"
              className="input"
            />
          </Field>
        </fieldset>

        {/* SECCIÓN: Sobre tu proyecto */}
        <fieldset className="space-y-5">
          <legend className="text-lg font-semibold text-gray-900 mb-1 pb-2 border-b border-gray-200 w-full">
            Sobre tu proyecto
          </legend>

          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Tipo de instalación" required>
              <select
                name="tipo_instalacion"
                value={form.tipo_instalacion}
                onChange={handleChange}
                required
                className="input"
              >
                <option value="residencial">Residencial (casa / apartamento)</option>
                <option value="comercial">Comercial (negocio / oficina)</option>
                <option value="industrial">Industrial (nave / planta)</option>
              </select>
            </Field>

            <Field label="Tipo de techo o superficie" required>
              <select
                name="tipo_techo"
                value={form.tipo_techo}
                onChange={handleChange}
                required
                className="input"
              >
                <option value="">— Selecciona una opción —</option>
                <option value="teja">Teja</option>
                <option value="losa">Losa / concreto</option>
                <option value="metalico">Metálico / zinc</option>
                <option value="suelo">Suelo / terreno</option>
                <option value="otro">Otro</option>
              </select>
            </Field>
          </div>

          <Field
            label="Consumo eléctrico mensual (kWh)"
            hint="Aparece en tu factura de electricidad. Si no lo sabes, déjalo vacío y lo estimamos nosotros."
          >
            <input
              type="number"
              name="consumo_mensual_kwh"
              value={form.consumo_mensual_kwh}
              onChange={handleChange}
              step="0.01"
              min="0"
              placeholder="Ej: 350"
              className="input"
            />
          </Field>
        </fieldset>

        {/* SECCIÓN: Mensaje */}
        <fieldset className="space-y-5">
          <legend className="text-lg font-semibold text-gray-900 mb-1 pb-2 border-b border-gray-200 w-full">
            Mensaje adicional
          </legend>

          <Field
            label="Cuéntanos más (opcional)"
            hint="¿Algo que debamos saber antes de la visita? Accesos, horarios, dudas…"
          >
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              rows={4}
              placeholder="Escribe aquí cualquier detalle adicional…"
              className="input resize-none"
            />
          </Field>
        </fieldset>

        {error && (
          <p className="bg-red-100 text-red-700 p-4 rounded">Error: {error}</p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
        >
          {enviando ? 'Enviando...' : 'Enviar solicitud'}
        </button>
      </form>
    </div>
  )
}

function Field({ label, required = false, hint, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </span>
      {children}
      {hint && <span className="block text-xs text-gray-500 mt-1">{hint}</span>}
    </label>
  )
}
