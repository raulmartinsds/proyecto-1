import { NavLink } from "react-router-dom";

function NavegacionAdmin() {
    return (
        <nav className="flex flex-col gap-4 border-b border-gray-200 p-4 md:w-64 md:border-b-0 md:border-r">
            <NavLink to="/admin" end>Inicio</NavLink>
            <NavLink to="/admin/categorias">Categorías</NavLink>
            <NavLink to="/admin/platos">Platos</NavLink>
            <NavLink to="/admin/menu-del-dia">Menú del Día</NavLink>
        </nav>
    );
}

export default NavegacionAdmin;