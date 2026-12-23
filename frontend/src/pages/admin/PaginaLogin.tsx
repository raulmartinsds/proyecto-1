import { Link, useNavigate } from "react-router-dom"
import logo from "../../assets/logo.png"
import { useState } from "react"
import type { SubmitEvent } from "react"

function PaginaLogin() {

    const[usuario, setUsuario]= useState("")
    const [contrasenya, setContrasenya]=useState("")

    const [error, setError]=useState("")

    const navigate = useNavigate()

    function manejarEnvio(e: SubmitEvent<HTMLFormElement>){
        e.preventDefault()

        if(usuario.trim()===""){
            setError("Introduce tu usuario.")
            return
        }
        if(contrasenya.trim()===""){
            setError("Introduce tu contraseña")
            return
        }
        setError("")
        navigate("/admin")
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-superficie px-4 py-10">

            <div className="w-full max-w-md space-y-8 rounded-xl border border-borde bg-fondo p-8 md:p-10">

                <header className="space-y-3 text-center">

                    <img
                        src={logo}
                        alt="El Rincón de José y Paula"
                        className="mx-auto h-24 w-24 object-contain"
                    />

                    <h1 className="font-titulos text-3xl font-medium text-primario">
                        El Rincón
                    </h1>

                    <p className="font-titulos text-xl text-primario">
                        de José y Paula
                    </p>

                    <div className="mx-auto h-0.5 w-12 bg-acento" />

                    <p className="text-sm text-texto/70">
                        Acceso a administración
                    </p>

                </header>

                <form
                    className="space-y-6"
                    onSubmit={manejarEnvio}
                >

                    <div className="space-y-2">

                        <label
                            htmlFor="usuario"
                            className="block text-sm font-medium"
                        >
                            Usuario
                        </label>

                        <input
                            id="usuario"
                            value={usuario}
                            onChange={(e)=> setUsuario(e.target.value)}
                            type="text"
                            autoComplete="username"
                            placeholder="Introduce tu usuario"
                            className="w-full rounded-md border border-borde px-4 py-3 outline-none transition-colors focus:border-primario"
                        />

                    </div>

                    <div className="space-y-2">

                        <label
                            htmlFor="contrasena"
                            className="block text-sm font-medium"
                        >
                            Contraseña
                        </label>

                        <input
                            id="contrasena"
                            value={contrasenya}
                            onChange={(e)=> setContrasenya(e.target.value)}
                            type="password"
                            autoComplete="current-password"
                            placeholder="Introduce tu contraseña"
                            className="w-full rounded-md border border-borde px-4 py-3 outline-none transition-colors focus:border-primario"
                        />

                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </p>
                    )}
                    <button
                        type="submit"
                        className="w-full rounded-md bg-primario px-6 py-3 font-medium text-white transition-colors hover:bg-primario/90"
                    >
                        Iniciar sesión
                    </button>

                </form>

                <div className="border-t border-borde pt-6 text-center">

                    <Link
                        to="/"
                        className="text-sm font-medium text-acento hover:underline"
                    >
                        ← Volver a la página pública
                    </Link>

                </div>

            </div>

        </main>
    )
}

export default PaginaLogin