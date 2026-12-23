import type { Alergeno } from "./carta"

export interface PlatoMenu {
    id:string
    nombre:string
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
}