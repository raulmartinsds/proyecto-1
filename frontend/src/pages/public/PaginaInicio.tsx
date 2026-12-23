import {Link } from 'react-router-dom'
import { useIdioma } from '../../hooks/useIdioma'

function PaginaInicio() {
    const {textos}=useIdioma()

    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <section className="rounded-xl bg-primario px-6 py-16 text-center text-white">
                <h1 className="text-3xl font-semibold md:text-5xl">El Rincón de José y Paula</h1>

                <p className="mx-auto mt-4 max-w-xl text-lg">{textos.eslogan}</p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link to="/carta" className="rounded-md bg-white px-6 py-3 font-semibold text-primario">{textos.verCarta}</Link>
                    <Link to="/menu-del-dia" className="rounded-md bg-white px-6 py-3 font-semibold text-primario">{textos.verMenuDiario}</Link>
                </div>
            </section>

            <section className="rounded-xl border border-borde bg-superficie p-6 text-center">
                <h2 className="text-2xl font-semibold">{textos.nuestroRestaurante}</h2>

                <p className="mx-auto mt-4 max-w-2xl">
                    {textos.descripcionRestaurante}
                </p>

                <Link to="/contacto" className="mt-4 inline-block font-semibold text-primario hover:underline">{textos.conocenos}</Link>
            </section>
        </div>
    )
    }

export default PaginaInicio