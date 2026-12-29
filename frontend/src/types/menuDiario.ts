import type { Alergeno } from "./carta"

export interface PlatoMenu {
    id:string
    nombre:string
    nombreEn?:string
    tipo: "primero"|"segundo"|"postre"
    disponible:boolean
    alergenos:Alergeno[]
}

export interface MenuDiario{
    id:string
    fecha:string
    precio:number
    publicado:boolean
    platos:PlatoMenu[]
    imagen?:string | null
}