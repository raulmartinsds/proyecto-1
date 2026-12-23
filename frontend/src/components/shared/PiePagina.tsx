import { Link } from "react-router-dom"
import { useIdioma } from "../../hooks/useIdioma"
import logo from "../../assets/logo.png"

function PiePagina() {
    const { textos } = useIdioma()

    return (
        <footer className="border-t border-borde bg-superficie">

            <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">

                <div className="grid gap-12 text-center md:grid-cols-3 md:gap-8">

                    <div className="flex flex-col items-center space-y-4">

                        <Link to="/">
                            <img
                                src={logo}
                                alt="El Rincón de José y Paula"
                                className="h-20 w-20 object-contain"
                                loading="lazy"
                            />
                        </Link>

                        <p className="font-titulos text-2xl font-medium text-primario">
                            El Rincón
                        </p>

                        <p className="font-titulos text-lg text-primario">
                            de José y Paula
                        </p>

                        <p className="max-w-xs text-sm leading-relaxed text-texto/70">
                            {textos.esloganPie}
                        </p>

                    </div>

                    <div className="space-y-5">

                        <h2 className="font-titulos text-xl font-medium text-primario">
                            {textos.nuestraCarta}
                        </h2>

                        <nav className="flex flex-col items-center gap-4 text-sm">

                            <Link
                                to="/"
                                className="transition-colors hover:text-acento"
                            >
                                {textos.inicio}
                            </Link>

                            <Link
                                to="/carta"
                                className="transition-colors hover:text-acento"
                            >
                                {textos.carta}
                            </Link>

                            <Link
                                to="/menu-del-dia"
                                className="transition-colors hover:text-acento"
                            >
                                {textos.menuDiario}
                            </Link>

                            <Link
                                to="/contacto"
                                className="transition-colors hover:text-acento"
                            >
                                {textos.contacto}
                            </Link>

                        </nav>

                    </div>

                    <div className="space-y-5">

                        <h2 className="font-titulos text-xl font-medium text-primario">
                            {textos.contacto}
                        </h2>

                        <div className="space-y-2 text-sm">

                            <p>Calle Martín de los Heros, 40</p>
                            <p>{textos.pais}</p>

                        </div>

                        <div className="space-y-2 text-sm">

                            <p>{textos.horarioApertura}</p>
                            <p>{textos.domingoCerrado}</p>

                        </div>

                        <a
                            href="tel:+34911276430"
                            className="block text-sm transition-colors hover:text-acento"
                        >
                            911 276 430
                        </a>

                        <a
                            href="https://www.instagram.com/elrincon_dejose/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-sm font-medium text-acento hover:underline"
                        >
                            Instagram
                        </a>

                    </div>

                </div>

                <div className="mt-12 border-t border-borde pt-6 text-center">

                    <p className="text-xs text-texto/60">
                        © {new Date().getFullYear()} El Rincón de José y Paula
                    </p>

                </div>

            </div>

        </footer>
    )
}

export default PiePagina