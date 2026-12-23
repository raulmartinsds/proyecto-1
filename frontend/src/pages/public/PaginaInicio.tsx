import {Link } from 'react-router-dom'
import { useIdioma } from '../../hooks/useIdioma'

import fotoPortada from '../../assets/fotos/carne-patatas-pimientos.jpg'
import fotoInterior from '../../assets/fotos/interior.jpg'
import fotoBocadillo from "../../assets/fotos/bocadillo-xxl.jpg"
import fotoHuevos from "../../assets/fotos/huevos-jamon.jpg"
import fotoCombinado from "../../assets/fotos/plato-combinado.jpg"
import fotoFlan from "../../assets/fotos/flan.jpg"
import fotoFachada from "../../assets/fotos/fachada.jpg"

function PaginaInicio() {
    const {textos}=useIdioma()

    const especialidades = [
        {
            imagen: fotoBocadillo,
            nombre: textos.especialidadBocadillos,
            destino: "/carta#categoria-2"
        },
        {
            imagen: fotoHuevos,
            nombre: textos.especialidadRaciones,
            destino: "/carta#categoria-1"
        },
        {
            imagen: fotoCombinado,
            nombre: textos.especialidadCombinados,
            destino: "/carta#categoria-7"
        },
        {
            imagen: fotoFlan,
            nombre: textos.especialidadPostres,
            destino: "/carta#categoria-9"
        }
    ]

    return (
        <div className="mx-auto max-w-7xl space-y-20 px-4 py-8 md:space-y-28 md:py-14">

            <section className="grid items-center gap-10 md:grid-cols-2 md:gap-16">

                <div className="space-y-8 text-center md:text-left">

                    <p className="text-sm font-medium uppercase tracking-widest text-acento">
                        {textos.ubicacionRestaurante}
                    </p>

                    <h1 className="font-titulos text-4xl font-medium leading-tight text-primario lg:text-5xl">
                        El Rincón de José y Paula
                    </h1>

                    <div className="mx-auto h-0.5 w-16 bg-acento md:mx-0" />

                    <p className="mx-auto max-w-lg text-lg leading-relaxed md:mx-0">
                        {textos.subtituloInicio}
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 md:justify-start">

                        <Link
                            to="/carta"
                            className="bg-primario px-8 py-4 font-medium text-white transition-colors hover:bg-primario/90"
                        >
                            {textos.verCarta}
                        </Link>

                        <Link
                            to="/menu-del-dia"
                            className="border border-primario px-8 py-4 font-medium text-primario transition-colors hover:bg-superficie"
                        >
                            {textos.verMenuDiario}
                        </Link>

                    </div>
                </div>

                <div className="aspect-4/3 overflow-hidden">
                    <img
                        src={fotoPortada}
                        alt={textos.imagenPortada}
                        className="h-full w-full object-cover"
                    />
                </div>

            </section>

            <section className="grid items-center gap-10 border-t border-borde pt-12 md:grid-cols-2 md:gap-16 md:pt-20">

                <div className="aspect-4/3 overflow-hidden">
                    <img
                        src={fotoInterior}
                        alt={textos.imagenInterior}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_45%]"
                    />
                </div>

                <div className="space-y-6 text-center md:text-left">

                    <h2 className="font-titulos text-3xl font-medium text-primario md:text-4xl">
                        {textos.nuestroRestaurante}
                    </h2>

                    <div className="mx-auto h-0.5 w-12 bg-acento md:mx-0" />

                    <p className="text-lg leading-relaxed">
                        {textos.descripcionRestaurante}
                    </p>

                </div>

            </section>

            <section className="space-y-12 border-t border-borde pt-12 md:pt-20">

                <div className="space-y-5 text-center">

                    <h2 className="font-titulos text-3xl font-medium text-primario md:text-4xl">
                        {textos.nuestrasEspecialidades}
                    </h2>

                    <div className="mx-auto h-0.5 w-12 bg-acento" />

                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6">

                    {especialidades.map((especialidad) => (
                        <Link key={especialidad.imagen} to={especialidad.destino}className="group block space-y-4">

                            <div className="aspect-square overflow-hidden">

                                <img
                                    src={especialidad.imagen}
                                    alt={especialidad.nombre}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                            </div>

                            <h3 className="text-center font-titulos text-lg font-medium text-primario md:text-xl">
                                {especialidad.nombre}
                            </h3>

                        </Link>
                    ))}

                </div>

                <div className="text-center">

                    <Link
                        to="/carta"
                        className="inline-block border border-primario px-8 py-4 font-medium text-primario transition-colors hover:bg-primario hover:text-white"
                    >
                        {textos.verCarta}
                    </Link>

                </div>

            </section>

            <section className="grid items-center gap-10 bg-superficie p-6 md:grid-cols-2 md:gap-16 md:p-12">

                <div className="space-y-6 text-center md:text-left">

                    <h2 className="font-titulos text-3xl font-medium text-primario md:text-4xl">
                        {textos.visitanosInicio}
                    </h2>

                    <div className="mx-auto h-0.5 w-12 bg-acento md:mx-0" />

                    <p className="text-lg">
                        Calle Martín de los Heros, 40
                    </p>

                    <p>Argüelles, Madrid</p>

                    <a
                        href="tel:+34911276430"
                        className="block transition-colors hover:text-acento"
                    >
                        911 276 430
                    </a>

                    <Link
                        to="/contacto"
                        className="inline-block border-b border-acento pb-2 font-medium text-acento"
                    >
                        {textos.comoLlegar}
                    </Link>

                </div>

                <div className="aspect-4/3 overflow-hidden">
                    <img
                        src={fotoFachada}
                        alt={textos.imagenFachada}
                        loading="lazy"
                        className="h-full w-full object-cover"
                    />
                </div>

            </section>

        </div>
    )
}

export default PaginaInicio