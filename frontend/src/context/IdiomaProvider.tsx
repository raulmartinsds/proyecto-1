import { useState, useCallback, useMemo, useEffect } from "react"
import type { ReactNode } from "react"
import type { Idioma } from "../types/idiomas"
import { IdiomaContext } from "./IdiomaContext"

interface PropsIdiomaProvider{
    children: ReactNode
}

function IdiomaProvider({children}: PropsIdiomaProvider){
    const [idiomaActivo, setIdiomaActivo]= useState<Idioma>(()=>{
    const idiomaGuardado = localStorage.getItem("idioma")

    if(idiomaGuardado==="es" || idiomaGuardado==="en"){
        return idiomaGuardado
    }

    const idiomaNavegador = navigator.language.toLowerCase()

    if(idiomaNavegador.startsWith("en")){
        return "en"
    }

    return "es"
}) 

    const cambiarIdioma = useCallback((idioma: Idioma)=>{
        setIdiomaActivo(idioma)
        localStorage.setItem("idioma", idioma)
    }, [])

    const valorContexto = useMemo(()=>({
        idioma: idiomaActivo,
        cambiarIdioma
    }), [idiomaActivo, cambiarIdioma])

    useEffect(()=>{
        document.documentElement.lang = idiomaActivo
    }, [idiomaActivo])

    return (
        <IdiomaContext.Provider value={valorContexto}>
            {children}
        </IdiomaContext.Provider>
    )
}

export default IdiomaProvider