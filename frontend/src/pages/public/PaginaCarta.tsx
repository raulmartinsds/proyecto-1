import { obtenerCategoriasMock, obtenerProductosMock } from "../../mocks/carta"
import ProductoCarta from "../../components/carta/ProductoCarta"
import { useState, useEffect, useMemo } from "react"
import { useIdioma } from "../../hooks/useIdioma"
import { useLocation } from "react-router-dom"

function PaginaCarta() {
    const { idioma, textos } = useIdioma()
    const { hash } = useLocation()

    const categorias = useMemo(
        () => obtenerCategoriasMock(idioma),
        [idioma]
    )

    const productos = useMemo(
        () => obtenerProductosMock(idioma),
        [idioma]
    )

    const extrasBocadillos = useMemo(() => {
        const tamanos = productos
            .filter(producto => producto.categoriaId === "2")
            .flatMap(producto => producto.tamanos)

        return tamanos.filter((tamano, indice) =>
            tamanos.findIndex(elemento =>
                elemento.id === tamano.id
            ) === indice
        )
    }, [productos])

    const [seccionActiva, setSeccionActiva] = useState<
        "carta" | "vinos" | "desayunos"
    >("carta")

    const [busqueda, setBusqueda] = useState<string>("")

    const secciones = [
        { id: "carta", nombre: textos.carta },
        { id: "desayunos", nombre: textos.desayunos },
        { id: "vinos", nombre: textos.vinos }
    ] as const

    const productosFiltrados = useMemo(() =>
        productos.filter(producto =>
            producto.disponible &&
            producto.nombre.toLowerCase().includes(
                busqueda.trim().toLowerCase()
            )
        ),
        [productos, busqueda]
    )

    const categoriasFiltradas = useMemo(() =>
        categorias.filter(categoria =>
            categoria.seccion === seccionActiva &&
            productosFiltrados.some(producto =>
                producto.categoriaId === categoria.id
            )
        ),
        [categorias, seccionActiva, productosFiltrados]
    )

    useEffect(() => {
        if (hash) {
            const elemento = document.getElementById(hash.slice(1))

            elemento?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            })
        }
    }, [hash])

    return (
        <div className="mx-auto max-w-4xl space-y-12 px-4 py-8 md:py-14">

            <h1 className="text-center font-titulos text-4xl font-medium text-primario md:text-5xl">
                {textos.nuestraCarta}
            </h1>

            <nav className="flex justify-center gap-4 border-b border-borde sm:gap-8 md:gap-16">

                {secciones.map(seccion => (
                    <button
                        key={seccion.id}
                        type="button"
                        onClick={() => {
                            setSeccionActiva(seccion.id)
                            setBusqueda("")
                        }}
                        aria-pressed={seccionActiva === seccion.id}
                        className={`border-b-2 px-2 pb-4 text-base transition-colors md:text-lg ${
                            seccionActiva === seccion.id
                                ? "border-acento font-semibold text-acento"
                                : "border-transparent text-texto/70 hover:text-primario"
                        }`}
                    >
                        {seccion.nombre}
                    </button>
                ))}

            </nav>

            <input
                type="search"
                placeholder={textos.buscarProducto}
                aria-label={textos.buscarProducto}
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full border border-borde bg-superficie px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-texto/50 focus:border-primario"
            />

            {categoriasFiltradas.length === 0 && (
                <p className="py-12 text-center text-texto/70" role="status">
                    {textos.sinResultados}
                </p>
            )}

            {categoriasFiltradas.map(categoria => (
                <section
                    id={`categoria-${categoria.id}`}
                    className="scroll-mt-8 space-y-4"
                    key={categoria.id}
                >

                    <h2 className="border-b border-primario pb-3 font-titulos text-2xl font-medium text-primario md:text-3xl">
                        {categoria.nombre}
                    </h2>

                    {categoria.descripcion && (
                        <p className="text-sm text-texto">
                            {categoria.descripcion}
                        </p>
                    )}

                    {categoria.id === "2" && extrasBocadillos.length > 0 && (
                        <div className="space-y-3 bg-superficie p-4">

                            <p className="text-center text-sm font-medium text-primario">
                                {textos.suplementoIngrediente}
                            </p>

                            <div className="flex divide-x divide-borde">

                                {extrasBocadillos.map(tamano => (
                                    <div
                                        key={tamano.id}
                                        className="flex flex-1 flex-col items-center gap-1 px-2"
                                    >
                                        <span className="text-center text-xs text-texto/70 sm:text-sm">
                                            {tamano.nombre}
                                        </span>

                                        <span className="font-medium text-primario">
                                            +{tamano.precioExtra.toFixed(2)} €
                                        </span>
                                    </div>
                                ))}

                            </div>

                        </div>
                    )}

                    {productosFiltrados
                        .filter(
                            producto => producto.categoriaId === categoria.id
                        )
                        .map(producto => (
                            <ProductoCarta
                                key={producto.id}
                                producto={producto}
                            />
                        ))
                    }

                </section>
            ))}

        </div>
    )
}

export default PaginaCarta