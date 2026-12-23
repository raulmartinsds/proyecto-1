import SeccionMenu from "../../components/menu/SeccionMenu"
import { obtenerMenuDiarioMock } from "../../mocks/menuDiario"
import { useIdioma } from "../../hooks/useIdioma"

function PaginaMenuDiario(){
    const {idioma, textos}=useIdioma()
    const menuDiario=obtenerMenuDiarioMock(idioma)

    const primeros = menuDiario.platos.filter(
        plato=> plato.tipo==="primero" && plato.disponible)
    const segundos = menuDiario.platos.filter(
        plato=> plato.tipo==="segundo" && plato.disponible)
    const postres = menuDiario.platos.filter(
        plato=> plato.tipo==="postre" && plato.disponible)

    if(!menuDiario.publicado){
        return (
            <div className="mx-auto max-w-3xl space-y-6 text-center">
                <h1 className="text-4xl font-semibold text-primario">{textos.menuDiario}</h1>
                <p>{textos.menuNoDisponible}</p>
            </div>
        )
    }
    
    const fechaFormateada=new Date (menuDiario.fecha+ "T00:00:00").toLocaleDateString(idioma==="es"? "es-ES":"en-GB",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    })

    return(
        <div className="mx-auto max-w-3xl space-y-10 px-4 py-6 text-center">
            <header className="space-y-3">
                <h1 className="text-3xl font-semibold text-primario md:text-4xl">{textos.menuDiario}</h1>
                <p className="capitalize text-texto">{fechaFormateada}</p>
            </header>
            
            
            <SeccionMenu titulo={textos.primerosPlatos} platos={primeros}/>
            <SeccionMenu titulo={textos.segundosPlatos} platos={segundos}/>
            <SeccionMenu titulo={textos.postres} platos={postres}/>

            <section className="space-y-4 border-t border-borde pt-6">
                <p className="text-3xl font-semibold text-shadow-primario">{menuDiario.precio.toFixed(2)}€</p>
                <p className="mx-auto max-w-md text-sm text-texto">{textos.condicionesMenu}</p>
            </section>
            
        </div>
    )
}

export default PaginaMenuDiario