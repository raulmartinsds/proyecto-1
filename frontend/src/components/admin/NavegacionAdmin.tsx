import { NavLink } from "react-router-dom";

function NavegacionAdmin() {
    function clasesEnlace({ isActive }: { isActive: boolean }) {
        return isActive
            ? 'rounded-md bg-primario px-4 py-3 font-semibold text-white'
            : 'rounded-md px-4 py-3 hover:bg-fondo'
    }

    return (
        <nav className="flex flex-col gap-2 border-b border-borde bg-superficie p-4 md:w-64 md:border-b-0 md:border-r">
            <NavLink to="/admin" end className={clasesEnlace}>
        Inicio
            </NavLink>

            <NavLink to="/admin/categorias" className={clasesEnlace}>
                Categorías
            </NavLink>

            <NavLink to="/admin/platos" className={clasesEnlace}>
                Platos
            </NavLink>

            <NavLink to="/admin/menu-del-dia" className={clasesEnlace}>
                Menú del Día
            </NavLink>
        </nav>
    )
}

export default NavegacionAdmin;