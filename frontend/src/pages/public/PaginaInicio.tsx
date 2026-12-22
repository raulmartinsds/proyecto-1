import {Link } from 'react-router-dom'

function PaginaInicio() {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <section className="rounded-xl bg-primario px-6 py-16 text-center text-white">
                <h1 className="text-3xl font-semibold md:text-5xl">El Rincón de José y Paula</h1>

                <p className="mx-auto mt-4 max-w-xl text-lg">Cocina casera, platos tradicionales y trato familiar.</p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link to="/carta" className="rounded-md bg-white px-6 py-3 font-semibold text-primario">Ver carta</Link>
                    <Link to="/menu-del-dia" className="rounded-md bg-white px-6 py-3 font-semibold text-primario">Ver menú del día</Link>
                </div>
            </section>

            <section className="rounded-xl border border-borde bg-superficie p-6 text-center">
                <h2 className="text-2xl font-semibold">Nuestro restaurante</h2>

                <p className="mx-auto mt-4 max-w-2xl">
                    Somos un restaurante familiar situado en Argüelles, Madrid,
                    donde podrás disfrutar de comida casera, platos tradicionales
                    y nuestro menú del día.
                </p>

                <Link to="/contacto" className="mt-4 inline-block font-semibold text-primario hover:underline">Conócenos</Link>
            </section>
        </div>
    )
    }

export default PaginaInicio