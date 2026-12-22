import { Link } from 'react-router-dom'

function Pagina404() {
    return (
        <div>
            <h1>Página no encontrada</h1>
            <p>La página que estás buscando no existe.</p>
            <Link to="/">Volver a la página principal</Link>
        </div>
    )
}

export default Pagina404