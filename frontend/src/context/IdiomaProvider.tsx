import { useState } from "react"
import type { ReactNode } from "react"
import type { Idioma } from "../types/idiomas"
import { IdiomaContext } from "./IdiomaContext"

interface PropsIdiomaProvider{
    children: ReactNode
}

function IdiomaProvider({children}: PropsIdiomaProvider){
    const [idiomaActivo, setIdiomaActivo]= useState<Idioma>(()=>{
        const idiomaGuardado = localStorage.getItem("idioma")

        if(idiomaGuardado==="es"|| idiomaGuardado ==="en"){
            return idiomaGuardado
        }

        return "es"
    })

    function cambiarIdioma(idioma: Idioma){
        setIdiomaActivo(idioma)
        localStorage.setItem("idioma",idioma)
    }

    return (
        <IdiomaContext.Provider value={{idioma:idiomaActivo, cambiarIdioma}}>
            {children}
        </IdiomaContext.Provider>
    )
}

export default IdiomaProvider