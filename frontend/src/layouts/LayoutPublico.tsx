import { Outlet } from 'react-router-dom'
import Cabecera from '../components/shared/Cabecera'
import PiePagina from '../components/shared/PiePagina'

function LayoutPublico(){
    return (
        <div className="flex min-h-screen flex-col">
            <Cabecera />

            <main className="flex-1 px-4 py-6">
                <Outlet />
            </main>
            <PiePagina/>
        </div>
    )
}

export default LayoutPublico