import { sql } from "../lib/db.js"
import { randomUUID } from "node:crypto"

export interface Categoria {
    id: string
    nombre: string
    descripcion: string | null
    seccion: "carta" | "desayunos" | "vinos"
}

export type DatosCategoria = Omit<Categoria, "id"> & {
    nombreEn?: string
}

type Idioma = "es" | "en"


export interface CategoriaAdmin extends Categoria {
    nombreEn: string
}

export async function obtenerCategoriasAdmin(): Promise<CategoriaAdmin[]> {

    const categorias = await sql`
        SELECT
            categoria.id,
            categoria.nombre,
            categoria.descripcion,
            categoria.seccion,
            COALESCE(traduccion_categoria.nombre, '') AS "nombreEn"
        FROM categoria

        LEFT JOIN traduccion_categoria
            ON categoria.id = traduccion_categoria.categoria_id
            AND traduccion_categoria.idioma_codigo = 'en'

        ORDER BY categoria.nombre
    `

    return categorias as CategoriaAdmin[]
}

export async function obtenerCategorias(idioma: Idioma = "es"): Promise<Categoria[]> {

    const categorias = await sql`
        SELECT
            categoria.id,
            COALESCE(traduccion_categoria.nombre, categoria.nombre) AS nombre,
            COALESCE(traduccion_categoria.descripcion, categoria.descripcion) AS descripcion,
            categoria.seccion
        FROM categoria

        LEFT JOIN traduccion_categoria
            ON categoria.id = traduccion_categoria.categoria_id
            AND traduccion_categoria.idioma_codigo = ${idioma}
            AND traduccion_categoria.idioma_codigo <> 'es'

        ORDER BY categoria.nombre
    `

    return categorias as Categoria[]
}

export async function obtenerCategoriaPorId(
    id: string,
    idioma: Idioma = "es"
): Promise<Categoria | null> {

    const categorias = await sql`
        SELECT
            categoria.id,
            COALESCE(traduccion_categoria.nombre, categoria.nombre) AS nombre,
            COALESCE(traduccion_categoria.descripcion, categoria.descripcion) AS descripcion,
            categoria.seccion
        FROM categoria

        LEFT JOIN traduccion_categoria
            ON categoria.id = traduccion_categoria.categoria_id
            AND traduccion_categoria.idioma_codigo = ${idioma}
            AND traduccion_categoria.idioma_codigo <> 'es'

        WHERE categoria.id = ${id}
    `

    return (categorias[0] as Categoria | undefined) ?? null
}



export async function crearCategoria(
    datos: DatosCategoria
): Promise<Categoria> {

    const id = randomUUID()

    const consultas = [
        sql`
            INSERT INTO categoria (
                id,
                nombre,
                descripcion,
                seccion
            )
            VALUES (
                ${id},
                ${datos.nombre},
                ${datos.descripcion},
                ${datos.seccion}
            )
            RETURNING id, nombre, descripcion, seccion
        `
    ]

    if (datos.nombreEn?.trim()) {
        consultas.push(
            guardarTraduccionCategoria(id, datos.nombreEn)
        )
    }

    const resultados = await sql.transaction(consultas)

    return resultados[0][0] as Categoria
}



export async function actualizarCategoria(
    id: string,
    datos: DatosCategoria
): Promise<Categoria | null> {

    const consultas = [
        sql`
            UPDATE categoria
            SET
                nombre = ${datos.nombre},
                descripcion = ${datos.descripcion},
                seccion = ${datos.seccion}
            WHERE id = ${id}
            RETURNING id, nombre, descripcion, seccion
        `
    ]

    if (datos.nombreEn !== undefined) {
        consultas.push(
            guardarTraduccionCategoria(id, datos.nombreEn)
        )
    }

    const resultados = await sql.transaction(consultas)

    return (resultados[0][0] as Categoria | undefined) ?? null
}



export async function eliminarCategoria(
    id: string
): Promise<boolean> {

    const categorias = await sql`
        DELETE FROM categoria
        WHERE id = ${id}
        RETURNING id
    `

    return categorias.length > 0
}



function guardarTraduccionCategoria(id: string, nombreEn: string) {

    const nombreTraducido = nombreEn.trim()

    if (nombreTraducido === "") {
        return sql`
            DELETE FROM traduccion_categoria
            WHERE categoria_id = ${id}
            AND idioma_codigo = 'en'
        `
    }

    return sql`
        INSERT INTO traduccion_categoria (
            categoria_id,
            idioma_codigo,
            nombre
        )
        SELECT
            id,
            'en',
            ${nombreTraducido}
        FROM categoria
        WHERE id = ${id}

        ON CONFLICT (categoria_id, idioma_codigo)
        DO UPDATE SET nombre = EXCLUDED.nombre
    `
}