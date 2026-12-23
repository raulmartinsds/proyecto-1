import { Outlet } from "react-router-dom"
import NavegacionAdmin from "../components/admin/NavegacionAdmin"

function LayoutAdmin() {
    return (
        <div className="flex min-h-screen flex-col bg-fondo md:flex-row">

            <NavegacionAdmin />

            <main className="min-w-0 flex-1 p-4 md:p-10">
                <Outlet />
            </main>

        </div>
    )
}

export default LayoutAdmin