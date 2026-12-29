import { Link, NavLink, useLocation } from "react-router-dom"

function NavegacionAdmin() {

    const { pathname } = useLocation()

    const enlaces = [
        { ruta: "/admin", nombre: "Inicio" },
        { ruta: "/admin/menu-del-dia", nombre: "Menú del día" },
        { ruta: "/admin/categorias", nombre: "Categorías" },
        { ruta: "/admin/productos", nombre: "Productos" }
    ]

    function clasesEnlace({ isActive }: { isActive: boolean }) {
        return `block rounded-md px-4 py-3 text-sm transition-colors ${
            isActive
                ? "bg-primario font-semibold text-white"
                : "text-texto hover:bg-borde/50"
        }`
    }

    return (
        <>

            {/* Cabecera móvil */}

            <header className="space-y-3 bg-primario px-4 py-4 text-white md:hidden">

                <div className="flex items-center justify-between gap-4">

                    <Link to="/admin" className="font-titulos text-lg">
                        Administración
                    </Link>

                    <Link to="/" className="text-sm hover:underline">
                        Ver web
                    </Link>

                </div>

                {pathname !== "/admin" && (
                    <Link
                        to="/admin"
                        className="inline-block text-sm text-white/80"
                    >
                        ← Volver al panel
                    </Link>
                )}

            </header>

            {/* Barra lateral de escritorio */}

            <aside className="hidden min-h-screen w-64 shrink-0 flex-col gap-6 border-r border-borde bg-superficie p-5 md:flex">

                <header className="space-y-2 border-b border-borde pb-5">

                    <p className="font-titulos text-xl font-medium text-primario">
                        El Rincón de José y Paula
                    </p>

                    <p className="text-sm text-texto/70">
                        Administración
                    </p>

                </header>

                <nav
                    aria-label="Navegación de administración"
                    className="flex flex-col gap-2"
                >

                    {enlaces.map(enlace => (
                        <NavLink
                            key={enlace.ruta}
                            to={enlace.ruta}
                            end={enlace.ruta === "/admin"}
                            className={clasesEnlace}
                        >
                            {enlace.nombre}
                        </NavLink>
                    ))}

                </nav>

                <div className="mt-auto border-t border-borde pt-5">

                    <Link
                        to="/"
                        className="block rounded-md border border-primario px-4 py-3 text-center text-sm font-medium text-primario transition-colors hover:bg-primario hover:text-white"
                    >
                        Ver página pública
                    </Link>

                </div>

            </aside>

        </>
    )
}

export default NavegacionAdmin