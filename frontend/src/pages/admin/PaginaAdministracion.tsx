import { menuDiarioMock } from "../../mocks/menuDiario"
import { Link } from "react-router-dom"

type EstadoMenu ="sin_crear" | "borrador" | "publicado"

function PaginaAdministracion(){
    const ahora= new Date()

    const anyo=ahora.getFullYear()
    const mes=String(ahora.getMonth()+1).padStart(2,"0")
    const dia=String(ahora.getDate()).padStart(2,"0")

    const fechaHoy=`${anyo}-${mes}-${dia}`

    const fechaFormateada = ahora.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
})

    const menus=[menuDiarioMock]

    const menuHoy =menus.find(menu=> menu.fecha===fechaHoy)
    let estadoMenu: EstadoMenu

    if(!menuHoy){
        estadoMenu="sin_crear"
    }
    else if(menuHoy.publicado){
        estadoMenu="publicado"
    }else{
        estadoMenu="borrador"
    }

    const accesosGestion = [
    {
        titulo: "Categorías",
        descripcion: "Organiza las categorías de la carta.",
        ruta: "/admin/categorias"
    },
    {
        titulo: "Productos",
        descripcion: "Gestiona productos, precios y disponibilidad.",
        ruta: "/admin/productos"
    }
]

    return (
        <div className="mx-auto max-w-5xl space-y-8">

            <header className="space-y-2">

                <h1 className="font-titulos text-3xl font-medium text-primario md:text-4xl">
                    Panel de administración
                </h1>

                <p className="text-sm text-texto/70">
                    Gestiona la carta y el menú del día.
                </p>

                <p className="capitalize text-sm text-texto/70">
                    {fechaFormateada}
                </p>

                

            </header>
            <section className="space-y-6 rounded-lg border border-borde bg-superficie p-6 md:p-8">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <h2 className="font-titulos text-2xl font-medium text-primario">
                        Menú de hoy
                    </h2>

                    {estadoMenu === "sin_crear" && (
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                            Sin crear
                        </span>
                    )}

                    {estadoMenu === "borrador" && (
                        <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700">
                            Borrador
                        </span>
                    )}

                    {estadoMenu === "publicado" && (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
                            Publicado
                        </span>
                    )}

                </div>

                {estadoMenu === "sin_crear" && (
                    <p className="text-texto/70">
                        Todavía no has creado el menú de hoy.
                    </p>
                )}

                {estadoMenu === "borrador" && (
                    <p className="text-texto/70">
                        El menú está preparado, pero todavía no está publicado.
                    </p>
                )}

                {estadoMenu === "publicado" && (
                    <p className="text-texto/70">
                        El menú de hoy está disponible en la página pública.
                    </p>
                )}

                {menuHoy && (
                    <div className="border-t border-borde pt-4">

                        <p className="text-sm text-texto/70">
                            Precio del menú
                        </p>

                        <p className="font-titulos text-3xl font-semibold text-primario">
                            {menuHoy.precio.toFixed(2)} €
                        </p>

                    </div>
                )}

                <Link
                    to="/admin/menu-del-dia"
                    className="inline-block w-full rounded-md bg-primario px-6 py-3 text-center font-medium text-white transition-colors hover:bg-primario/90 sm:w-auto"
                >
                    {estadoMenu === "sin_crear"
                        ? "Crear menú del día"
                        : "Editar menú del día"}
                </Link>

            </section>
            <section className="space-y-4 md:hidden">

                <h2 className="font-titulos text-xl font-medium text-primario">
                    Gestión de la carta
                </h2>

                {accesosGestion.map(acceso => (
                    <Link
                        key={acceso.ruta}
                        to={acceso.ruta}
                        className="flex items-center justify-between gap-4 rounded-lg border border-borde p-5 transition-colors hover:bg-superficie"
                    >

                        <div className="space-y-1">

                            <h3 className="font-medium text-primario">
                                {acceso.titulo}
                            </h3>

                            <p className="text-sm text-texto/70">
                                {acceso.descripcion}
                            </p>

                        </div>

                        <span className="text-xl text-acento">
                            →
                        </span>

                    </Link>
                ))}

            </section>

        </div>
    )
}

export default PaginaAdministracion