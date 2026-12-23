import { useIdioma } from "../../hooks/useIdioma"

function SelectorIdioma() {
    const {idioma, cambiarIdioma} = useIdioma()

    return (
        <div className="flex items-center gap-3 text-sm">
            <button
                type="button"
                onClick={() => cambiarIdioma('es')}
                aria-pressed={idioma === 'es'}
                className={idioma === 'es' ? "font-semibold text-acento": "text-primario hover:text-acento"}>
                ES
            </button>

            <span className="text-borde">/</span>

            <button
                type="button"
                onClick={() => cambiarIdioma('en')}
                aria-pressed={idioma === 'en'}
                className={idioma === 'en' ? "font-semibold text-acento": "text-primario hover:text-acento"}>
                EN
            </button>
        </div>
    )
}

export default SelectorIdioma