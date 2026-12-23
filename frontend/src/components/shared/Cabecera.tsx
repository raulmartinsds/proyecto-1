import { NavLink } from 'react-router-dom'
import { useIdioma } from '../../hooks/useIdioma'

import SelectorIdioma from './SelectorIdioma'

function Cabecera(){
    const {textos}= useIdioma()

    function clasesEnlace({ isActive }: { isActive: boolean }) {
        return isActive
            ? 'text-secundario font-semibold'
            : 'text-white'
        }
    return (
        <header className=" bg-primario text-white">
            <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-6 md:grid-cols-[1fr_auto_1fr]">
                <p className="text-xl font-semibold md:col-start-2 md:text-3xl">El Rincón de José y Paula</p>

                <div className="md:col-start-3 md:justify-self-end">
                    <SelectorIdioma />
                </div>
                </div>

                <nav className="flex flex-wrap justify-center gap-4 border-t border-white/20 px-4 py-4 md:gap-10">
                    <NavLink to="/" className={clasesEnlace}>{textos.inicio}</NavLink>
                    <NavLink to="/carta" className={clasesEnlace}>{textos.carta}</NavLink>
                    <NavLink to="/menu-del-dia" className={clasesEnlace}>{textos.menuDiario}</NavLink>
                    <NavLink to="/contacto" className={clasesEnlace}>{textos.contacto}</NavLink>
                </nav>
            
        </header>
    )
}

export default Cabecera