import { NavLink } from 'react-router-dom'

function Cabecera(){
    return (
        <header className="border-b border-gray-200 px-4 py-4">
            <p className="text-xl font-semibold">El Rincón de José y Paula</p>

            <nav className="flex flex-wrap gap-4 mt-4">
                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/carta">Carta</NavLink>
                <NavLink to="/menu-del-dia">Menú del día</NavLink>
                <NavLink to="/contacto">Contáctanos</NavLink>
            </nav>
        </header>
    )
}

export default Cabecera