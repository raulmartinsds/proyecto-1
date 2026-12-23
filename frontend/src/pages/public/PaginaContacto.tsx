import { useIdioma } from "../../hooks/useIdioma"
import fotoFachada from "../../assets/fotos/fachada.jpg"

function PaginaContacto() {
    const { textos } = useIdioma()

    return (
        <div className="mx-auto w-full max-w-6xl space-y-14 px-4 py-8 md:space-y-20 md:py-14">

            <header className="space-y-5 text-center">

                <h1 className="font-titulos text-4xl font-medium text-primario md:text-5xl">
                    {textos.visitanos}
                </h1>

                <div className="mx-auto h-0.5 w-12 bg-acento" />

                <p className="text-lg text-texto/70">
                    El Rincón de José y Paula
                </p>

            </header>

            <section className="grid items-center gap-12 md:grid-cols-2 md:gap-16">

                <div className="space-y-10 text-center md:text-left">

                    <div className="space-y-3">

                        <h2 className="font-titulos text-2xl font-medium text-primario">
                            {textos.direccion}
                        </h2>

                        <p>Calle Martín de los Heros, 40</p>

                        <p className="text-texto/70">
                            {textos.pais}
                        </p>

                    </div>

                    <div className="space-y-3">

                        <h2 className="font-titulos text-2xl font-medium text-primario">
                            {textos.horario}
                        </h2>

                        <p>{textos.horarioApertura}</p>

                        <p className="text-texto/70">
                            {textos.domingoCerrado}
                        </p>

                    </div>

                    <div className="space-y-3">

                        <h2 className="font-titulos text-2xl font-medium text-primario">
                            {textos.telefono}
                        </h2>

                        <a
                            href="tel:+34911276430"
                            className="inline-block font-medium text-acento hover:underline"
                        >
                            911 276 430
                        </a>

                    </div>

                    <div className="space-y-3">

                        <h2 className="font-titulos text-2xl font-medium text-primario">
                            Instagram
                        </h2>

                        <a
                            href="https://www.instagram.com/elrincon_dejose/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block font-medium text-acento hover:underline"
                        >
                            @elrincon_dejose
                        </a>

                    </div>

                </div>

                <div className="aspect-4/3 overflow-hidden">

                    <img
                        src={fotoFachada}
                        alt={textos.imagenFachada}
                        className="h-full w-full object-cover"
                    />

                </div>

            </section>

            <section className="w-full space-y-8 border-t border-borde pt-12">

                <h2 className="text-center font-titulos text-3xl font-medium text-primario">
                    {textos.comoLlegar}
                </h2>

                <div className="h-[320px] w-full overflow-hidden border-4 border-blue-500 md:h-[450px]">

                    <iframe
                        title={textos.tituloMapa}
                        src="https://maps.google.com/maps?q=El%20Rinc%C3%B3n%20de%20Jos%C3%A9%20y%20Paula%2C%20Calle%20Mart%C3%ADn%20de%20los%20Heros%2040%2C%20Madrid&z=17&output=embed"
                        className="block h-full w-full border-4 border-red-500"
                        allowFullScreen
                        loading="eager"
                        width="100%"
                        height="100%"
                        referrerPolicy="strict-origin-when-cross-origin"
                    />

                </div>

                <div className="text-center">

                    <a
                        href="https://www.google.com/maps/search/?api=1&query=El+Rincón+de+José+y+Paula+Calle+Martín+de+los+Heros+40+Madrid"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border border-primario px-8 py-4 font-medium text-primario transition-colors hover:bg-primario hover:text-white"
                    >
                        {textos.abrirMapa}
                    </a>

                </div>

            </section>

        </div>
    )
}

export default PaginaContacto