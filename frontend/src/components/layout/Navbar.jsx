import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Tienda' },
  { to: '/instalacion', label: 'Instalación' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <span className="text-2xl">☀️</span>
          <span>Sun<span className="text-amber-500">Source</span></span>
        </Link>

        {/* Enlaces centrales */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map(l => (
            <NavLink 
              key={l.to} 
              to={l.to} 
              end={l.to === '/'}
              className={({ isActive }) => isActive ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900 transition-colors'}
            >
              {l.label}
            </NavLink>
          ))}
          <a href="#contacto" className="text-gray-600 hover:text-gray-900 transition-colors">
            Contacto
          </a>
        </nav>

        {/* Acciones de la derecha */}
        <div className="flex items-center gap-4">
          {user ? (
            // ZONA ADMIN (Solo visible si el admin está logueado)
            <>
              <Link to="/admin/productos" className="hidden md:block text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors">
                Panel Admin
              </Link>
              <button onClick={handleLogout} className="text-sm font-semibold text-red-600 hover:text-red-800 transition-colors">
                Cerrar Sesión
              </button>
            </>
          ) : (
            // ZONA CLIENTE (Nunca ven el login)
            <a href="tel:+5355555555" className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors">
              📞 +53 5559 1747
            </a>
          )}
        </div>

      </div>
    </header>
  )
}
