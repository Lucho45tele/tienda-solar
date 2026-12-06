import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CatalogoPage from './pages/CatalogoPage'
import ProductoDetallePage from './pages/ProductoDetallePage'
import InstalacionPage from './pages/InstalacionPage'
import AdminProductosPage from './pages/AdminProductosPage'
import AdminSolicitudesPage from './pages/AdminSolicitudesPage'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas Públicas */}
        <Route path="/" element={<HomePage />} />
        <Route path="/productos" element={<CatalogoPage />} />
        <Route path="/productos/:id" element={<ProductoDetallePage />} />
        <Route path="/instalacion" element={<InstalacionPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas Protegidas (Solo Admin) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/productos" element={<AdminProductosPage />} />
          <Route path="/admin/solicitudes" element={<AdminSolicitudesPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
