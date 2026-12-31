import { sql } from "../lib/db.js"

import type {
    Alergeno,
    TamanoProducto
} from "./productosRepository.js"

type Idioma = "es" | "en"

export type Tamano = Omit<TamanoProducto, "precio">

export interface IdiomaDisponible {
    codigo: string
    nombre: string
}

export async function obtenerTamanos(): Promise<Tamano[]> {

    const tamanos = await sql`
        SELECT
            id,
            nombre,
            precio_extra::double precision AS "precioExtra"
        FROM tamano
        ORDER BY nombre
    `

    return tamanos as Tamano[]
}

export async function obtenerAlergenos(
    idioma: Idioma = "es"
): Promise<Alergeno[]> {

    const alergenos = await sql`
        SELECT
            alergeno.id,
            COALESCE(
                traduccion_alergeno.nombre,
                alergeno.nombre
            ) AS nombre
        FROM alergeno

        LEFT JOIN traduccion_alergeno
            ON alergeno.id = traduccion_alergeno.alergeno_id
            AND traduccion_alergeno.idioma_codigo = ${idioma}
            AND traduccion_alergeno.idioma_codigo <> 'es'

        ORDER BY alergeno.nombre
    `

    return alergenos as Alergeno[]
}

export async function obtenerIdiomas(): Promise<IdiomaDisponible[]> {

    const idiomas = await sql`
        SELECT codigo, nombre
        FROM idioma
        ORDER BY codigo
    `

    return idiomas as IdiomaDisponible[]
}

export async function actualizarSuplementoTamano(
    id: string,
    precioExtra: number
): Promise<Tamano | null> {

    const tamanos = await sql`
        UPDATE tamano
        SET precio_extra = ${precioExtra}
        WHERE id = ${id}
        RETURNING
            id,
            nombre,
            precio_extra::double precision AS "precioExtra"
    `

    return (tamanos[0] as Tamano | undefined) ?? null
}