import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CatalogoPage from './pages/CatalogoPage'
import ProductoDetallePage from './pages/ProductoDetallePage'
import InstalacionPage from './pages/InstalacionPage'
import AdminProductosPage from './pages/AdminProductosPage'
import AdminSolicitudesPage from './pages/AdminSolicitudesPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/productos" element={<CatalogoPage />} />
        <Route path="/productos/:id" element={<ProductoDetallePage />} />
        <Route path="/instalacion" element={<InstalacionPage />} />
        
        {/* Rutas de Administración */}
        <Route path="/admin/productos" element={<AdminProductosPage />} />
        <Route path="/admin/solicitudes" element={<AdminSolicitudesPage />} />
      </Route>
    </Routes>
  )
}
