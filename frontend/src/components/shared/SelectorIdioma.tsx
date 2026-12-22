import { useState } from 'react'

function SelectorIdioma() {
    const [idioma, setIdioma] = useState('es')

    return (
        <div className="flex items-center gap-2 text-sm">
            <button
                type="button"
                onClick={() => setIdioma('es')}
                aria-pressed={idioma === 'es'}
                className={idioma === 'es' ? 'text-secundario font-semibold' : 'text-white'}
            >
                ES
            </button>

            <span className="text-white/50">/</span>

            <button
                type="button"
                onClick={() => setIdioma('en')}
                aria-pressed={idioma === 'en'}
                className={idioma === 'en' ? 'text-secundario font-semibold' : 'text-white'}
            >
                EN
            </button>
        </div>
    )
}

export default SelectorIdioma