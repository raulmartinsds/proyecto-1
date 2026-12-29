import { Routes, Route } from 'react-router-dom'

import PaginaInicio from './pages/public/PaginaInicio'
import PaginaCarta from './pages/public/PaginaCarta'
import PaginaMenuDiario from './pages/public/PaginaMenuDiario'
import PaginaContacto from './pages/public/PaginaContacto'
import LayoutPublico from './layouts/LayoutPublico'

import LayoutAdmin from './layouts/LayoutAdmin'
import PaginaInicioAdministracion from './pages/admin/PaginaAdministracion'
import PaginaGestionCategorias from './pages/admin/PaginaGestionCategorias'
import PaginaGestionProductos from './pages/admin/PaginaGestionProductos'
import PaginaGestionMenuDiario from './pages/admin/PaginaGestionMenuDiario'
import PaginaLogin from './pages/admin/PaginaLogin'

import Pagina404 from './pages/Pagina404'

function App() {
  return (
    <Routes>
      <Route element={<LayoutPublico/>}>
        <Route path="/" element={<PaginaInicio/>}/>
        <Route path="/carta" element={<PaginaCarta/>}/>
        <Route path="/menu-del-dia" element={<PaginaMenuDiario/>}/>
        <Route path="/contacto" element={<PaginaContacto/>}/>
      </Route>

      <Route path="admin" element={<LayoutAdmin/>}>
        <Route index element={<PaginaInicioAdministracion/>}/>
        <Route path="categorias" element={<PaginaGestionCategorias/>}/>
        <Route path="productos" element={<PaginaGestionProductos/>}/>
        <Route path="menu-del-dia" element={<PaginaGestionMenuDiario/>}/>
      </Route>

      <Route path="admin/login" element={<PaginaLogin/>}/>

      <Route path="*" element={<Pagina404/>}/>
    </Routes>
  )
}

export default App