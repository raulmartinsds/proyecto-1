export interface Categoria {
    id : string
    nombre : string
    descripcion : string | null
    seccion: "carta" | "desayunos" | "vinos"
}

export interface Alergeno {
    id : string
    nombre : string
}

export interface TamanoProducto {
    id : string
    nombre : string
    precio : number
    precioExtra : number
}

export interface Producto {
    id : string
    nombre : string
    descripcion : string | null
    categoriaId : string
    alergenos : Alergeno[]
    tamanos : TamanoProducto[]
    disponible : boolean
    precio : number
    imagen: string | null
}