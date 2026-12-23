import { NavLink } from 'react-router-dom'
import { useIdioma } from '../../hooks/useIdioma'
import logo from "../../assets/logo.png"
import SelectorIdioma from './SelectorIdioma'

function Cabecera(){
    const {textos}= useIdioma()

    function clasesEnlace({ isActive }: { isActive: boolean }) {
        return `border-b-2 pb-2 transition-colors ${
            isActive
                ? "border-acento text-acento font-semibold"
                : "border-transparent text-primario hover:text-acento"
        }`
    }  
    
    return (
        <header className="border-b border-borde bg-fondo">
            <div className="relative mx-auto max-w-7xl px-4 py-8">

                <div className="absolute right-4 top-4 md:right-8">
                    <SelectorIdioma />
                </div>

                <div className="flex flex-col items-center gap-2 text-center">
                    <img src={logo} alt="" className="h-20 w-20 object-contain md:h-24 md:w-24"/>
                    <p className="font-titulos text-3xl font-semibold text-primario md:text-5xl">
                        El Rincón
                    </p>

                    <p className="font-titulos text-lg text-primario md:text-2xl">
                        de José y Paula
                    </p>

                </div>
            </div>

                <nav className="border-t border-borde px-4 py-5">
                    <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-3 sm:gap-x-12 md:gap-x-20 lg:gap-x-24">
                        <NavLink to="/" className={clasesEnlace}>{textos.inicio}</NavLink>
                        <NavLink to="/carta" className={clasesEnlace}>{textos.carta}</NavLink>
                        <NavLink to="/menu-del-dia" className={clasesEnlace}>{textos.menuDiario}</NavLink>
                        <NavLink to="/contacto" className={clasesEnlace}>{textos.contacto}</NavLink>
                    </div>
                    
                </nav>
            
        </header>
    )
}

export default Cabecera