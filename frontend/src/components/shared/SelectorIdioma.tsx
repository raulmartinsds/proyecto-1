import { useIdioma } from "../../hooks/useIdioma"

function SelectorIdioma() {
    const {idioma, cambiarIdioma} = useIdioma()

    return (
        <div className="flex items-center gap-2 text-sm">
            <button
                type="button"
                onClick={() => cambiarIdioma('es')}
                aria-pressed={idioma === 'es'}
                className={idioma === 'es' ? 'text-secundario font-semibold' : 'text-white'}
            >
                ES
            </button>

            <span className="text-white/50">/</span>

            <button
                type="button"
                onClick={() => cambiarIdioma('en')}
                aria-pressed={idioma === 'en'}
                className={idioma === 'en' ? 'text-secundario font-semibold' : 'text-white'}
            >
                EN
            </button>
        </div>
    )
}

export default SelectorIdioma