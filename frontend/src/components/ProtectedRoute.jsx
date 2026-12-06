import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
  const { user, cargando } = useAuth()

  if (cargando) {
    return <div className="text-center py-20 text-gray-500">Cargando...</div>
  }

  // Si no hay usuario (o no es admin), lo mandamos al login
  if (!user || !user.is_admin) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
