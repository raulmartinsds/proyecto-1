import { createContext } from "react"
import type { Idioma } from "../types/idiomas"

interface PropsIdiomaContext{
    idioma:Idioma
    cambiarIdioma: (idioma: Idioma)=>void
}

export const IdiomaContext = createContext<PropsIdiomaContext | undefined>(undefined)