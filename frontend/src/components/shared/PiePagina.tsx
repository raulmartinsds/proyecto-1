import { useIdioma } from "../../hooks/useIdioma"

function PiePagina(){
    const {textos}=useIdioma()
    return (
        <footer className="bg-superficie border-t border-borde px-4 py-6 text-center">
            <p className="font-semibold">El Rincón de José y Paula</p>
            <p className="mt-2 text-sm">{textos.esloganPie}</p>
        </footer>
    )
}

export default PiePagina