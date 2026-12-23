import SeccionMenu from "../../components/menu/SeccionMenu"
import { menuDiarioMock } from "../../mocks/menuDiario"

function PaginaMenuDiario(){

    const primeros = menuDiarioMock.platos.filter(
        plato=> plato.tipo==="primero" && plato.disponible)
    const segundos = menuDiarioMock.platos.filter(
        plato=> plato.tipo==="segundo" && plato.disponible)
    const postres = menuDiarioMock.platos.filter(
        plato=> plato.tipo==="postre" && plato.disponible)

    if(!menuDiarioMock.publicado){
        return (
            <div className="mx-auto max-w-3xl space-y-6 text-center">
                <h1 className="text-4xl font-semibold text-primario">Menú del día</h1>
                <p>El menú del día todavia no está disponible.</p>
            </div>
        )
    }
    
    const fechaFormateada=new Date (menuDiarioMock.fecha+ "T00:00:00").toLocaleDateString("es-ES",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    })

    return(
        <div className="mx-auto max-w-3xl space-y-10 px-4 py-6 text-center">
            <header className="space-y-3">
                <h1 className="text-3xl font-semibold text-primario md:text-4xl">Menú del día</h1>
                <p className="capitalize text-texto">{fechaFormateada}</p>
            </header>
            
            
            <SeccionMenu titulo="Primeros Platos" platos={primeros}/>
            <SeccionMenu titulo="Segundos Platos" platos={segundos}/>
            <SeccionMenu titulo="Postres" platos={postres}/>

            <section className="space-y-4 border-t border-borde pt-6">
                <p className="text-3xl font-semibold text-shadow-primario">{menuDiarioMock.precio.toFixed(2)}€</p>
                <p className="mx-auto max-w-md text-sm text-texto">Incluye primer plato, segundo plato, postre o café, bebida y pan.</p>
            </section>
            
        </div>
    )
}

export default PaginaMenuDiario