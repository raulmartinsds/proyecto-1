import SeccionMenu from "../../components/menu/SeccionMenu"
import { obtenerMenuDiarioMock } from "../../mocks/menuDiario"
import { useIdioma } from "../../hooks/useIdioma"

function PaginaMenuDiario() {
    const { idioma, textos } = useIdioma()
    const menuDiario = obtenerMenuDiarioMock(idioma)

    const primeros = menuDiario.platos.filter(
        plato => plato.tipo === "primero" && plato.disponible
    )

    const segundos = menuDiario.platos.filter(
        plato => plato.tipo === "segundo" && plato.disponible
    )

    const postres = menuDiario.platos.filter(
        plato => plato.tipo === "postre" && plato.disponible
    )

    if (!menuDiario.publicado) {
        return (
            <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-center">

                <h1 className="font-titulos text-4xl font-medium text-primario md:text-5xl">
                    {textos.menuDiario}
                </h1>

                <div className="mx-auto h-0.5 w-12 bg-acento" />

                <p className="text-texto/70">
                    {textos.menuNoDisponible}
                </p>

            </div>
        )
    }

    const fechaFormateada = new Date(
        menuDiario.fecha + "T00:00:00"
    ).toLocaleDateString(
        idioma === "es" ? "es-ES" : "en-GB",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    )

    return (
        <div className="mx-auto max-w-3xl space-y-12 px-4 py-8 text-center md:space-y-16 md:py-14">

            <header className="space-y-5">

                <h1 className="font-titulos text-4xl font-medium text-primario md:text-5xl">
                    {textos.menuDiario}
                </h1>

                <p className="capitalize text-texto/70">
                    {fechaFormateada}
                </p>

                <div className="mx-auto h-0.5 w-12 bg-acento" />

                <p className="font-titulos text-3xl font-semibold text-primario md:text-4xl">
                    {menuDiario.precio.toFixed(2)} €
                </p>

            </header>

            <SeccionMenu
                titulo={textos.primerosPlatos}
                platos={primeros}
            />

            <SeccionMenu
                titulo={textos.segundosPlatos}
                platos={segundos}
            />

            <SeccionMenu
                titulo={textos.postres}
                platos={postres}
            />

            <section className="border-t border-borde pt-8">

                <p className="mx-auto max-w-lg text-sm leading-relaxed text-texto/70">
                    {textos.condicionesMenu}
                </p>

            </section>

        </div>
    )
}

export default PaginaMenuDiario