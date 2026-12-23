import { Link } from 'react-router-dom'
import { useIdioma } from '../hooks/useIdioma'

function Pagina404() {
    const {textos} =useIdioma()
    return (
        <div>
            <h1>{textos.paginaNoEncontrada}</h1>
            <p>{textos.descripcion404}</p>
            <Link to="/">{textos.volverInicio}</Link>
        </div>
    )
}

export default Pagina404