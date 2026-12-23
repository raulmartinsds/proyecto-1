import { useContext } from "react"
import { IdiomaContext } from "../context/IdiomaContext"
import { traducciones } from "../i18n/traducciones"

export function useIdioma(){
    const contexto= useContext(IdiomaContext)

    if(contexto===undefined){
        throw new Error("useIdioma debe utilizarse dentro de IdiomaProvider")
    }

    return {
        ...contexto,
        textos: traducciones[contexto.idioma]
    }
}