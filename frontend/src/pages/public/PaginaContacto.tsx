function PaginaContacto() {
    return (
        <div className="mx-auto w-full max-w-5xl space-y-12 py-8 md:space-y-16 md:px-4 md:py-14">

            <header className="space-y-3 text-center">
                <h1 className="text-3xl font-semibold text-primario md:text-4xl">
                    Visítanos
                </h1>
                <p>El Rincón de José y Paula</p>
            </header>

            <section className="grid gap-x-16 gap-y-12 text-center sm:grid-cols-2 md:gap-y-16">

                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-primario">
                        Dirección
                    </h2>
                    <p>Calle Martín de los Heros, 40</p>
                    <p>Madrid, España</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-primario">
                        Horario
                    </h2>
                    <p>Lunes a sábado: 07:30 – 00:00</p>
                    <p>Domingos: cerrado</p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-primario">
                        Teléfono
                    </h2>
                    <a
                        href="tel:+34911276430"
                        className="hover:text-primario hover:underline"
                    >
                        911 276 430
                    </a>
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold text-primario">
                        Instagram
                    </h2>
                    <a
                        href="https://www.instagram.com/elrincon_dejose/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primario hover:underline"
                    >
                        @elrincon_dejose
                    </a>
                </div>

            </section>

            <section className="w-full space-y-6 border-t border-borde pt-8">

                <h2 className="text-center text-2xl font-semibold text-primario">
                    Cómo llegar
                </h2>

                <div className="relative h-[300px] w-full md:h-[450px]">
                    <iframe
                        title="Ubicación de El Rincón de José y Paula"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.203644577949!2d-3.7178439232092444!3d40.42648937143791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42286f22001ee5%3A0xdbab0bd4e43364da!2sBar%20restaurante%20El%20Rinc%C3%B3n%20de%20Jos%C3%A9%20y%20Paula!5e0!3m2!1ses!2ses!4v1798016631488!5m2!1ses!2ses"
                        className="absolute inset-0 h-full w-full border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                    />
                </div>

                <div className="text-center">
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=El+Rincón+de+José+y+Paula+Calle+Martín+de+los+Heros+40+Madrid"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primario hover:underline"
                    >
                        Abrir en Google Maps
                    </a>
                </div>

            </section>

        </div>
    )
}

export default PaginaContacto