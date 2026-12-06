import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)
  
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setEnviando(true)
    setError(null)

    try {
      await login(email, password)
      // Si todo va bien, entramos al panel de admin
      navigate('/admin/productos')
    } catch (err) {
      setError("Email o contraseña incorrectos.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm border border-gray-100">
        <div className="text-center mb-8">
          <span className="text-4xl">☀️</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Acceso Admin</h1>
          <p className="text-sm text-gray-500">SunSource</p>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" required 
              value={email} onChange={e => setEmail(e.target.value)} 
              className="input" placeholder="tu@email.com" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input 
              type="password" required 
              value={password} onChange={e => setPassword(e.target.value)} 
              className="input" placeholder="••••••••" 
            />
          </div>
          <button 
            type="submit" disabled={enviando}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50 mt-2"
          >
            {enviando ? 'Entrando...' : 'Iniciar Sesión'}
          </button>
        </form>
      </div>
    </div>
  )
}
