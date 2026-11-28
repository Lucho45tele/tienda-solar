import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/productos', label: 'Tienda' },
  { to: '/instalacion', label: 'Instalación' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <span className="text-2xl">☀️</span>
          Solar<span className="text-amber-500">Tech</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-gray-900 font-semibold'
                  : 'text-gray-600 hover:text-gray-900 transition-colors'
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/instalacion"
          className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          Solicitar instalación
        </Link>
      </div>
    </header>
  )
}
