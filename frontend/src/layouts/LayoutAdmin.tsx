import { Outlet } from "react-router-dom"
import NavegacionAdmin from "../components/admin/NavegacionAdmin"

function LayoutAdmin() {
    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <NavegacionAdmin />
            <main className="flex-1 p-4">
                <Outlet />
            </main>
        </div>
    )
}

export default LayoutAdmin