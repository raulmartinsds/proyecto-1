import { sql } from "../lib/db.js"
import { randomUUID } from "node:crypto"

type Idioma = "es" | "en"

export interface Alergeno {
    id: string
    nombre: string
}

export interface TamanoProducto {
    id: string
    nombre: string
    precio: number
    precioExtra: number
}

export interface Producto {
    id: string
    nombre: string
    descripcion: string | null
    categoriaId: string
    alergenos: Alergeno[]
    tamanos: TamanoProducto[]
    disponible: boolean
    precio: number
    imagen: string | null
}

export interface DatosTamanoProducto {
    tamanoId: string
    precio: number
}

export type DatosProducto = Omit<
    Producto,
    "id" | "alergenos" | "tamanos"
> & {
    nombreEn: string | null
    descripcionEn: string | null
    alergenoIds: string[]
    tamanos: DatosTamanoProducto[]
}

async function consultarProductos(
    idioma: Idioma,
    soloDisponibles: boolean,
    id: string | null = null
): Promise<Producto[]> {

    const productos = await sql`
        SELECT
            p.id,
            COALESCE(tp.nombre, p.nombre) AS nombre,
            COALESCE(tp.descripcion, p.descripcion) AS descripcion,
            p.categoria_id AS "categoriaId",
            p.disponible,
            p.precio::double precision AS precio,
            p.imagen,

            COALESCE(
                (
                    SELECT jsonb_agg(
                        jsonb_build_object(
                            'id', t.id,
                            'nombre', t.nombre,
                            'precio', pt.precio,
                            'precioExtra', t.precio_extra
                        )
                        ORDER BY pt.precio, t.nombre
                    )
                    FROM producto_tamano pt

                    INNER JOIN tamano t
                        ON pt.tamano_id = t.id

                    WHERE pt.producto_id = p.id
                ),
                '[]'::jsonb
            ) AS tamanos,

            COALESCE(
                (
                    SELECT jsonb_agg(
                        jsonb_build_object(
                            'id', a.id,
                            'nombre', COALESCE(ta.nombre, a.nombre)
                        )
                        ORDER BY a.nombre
                    )
                    FROM producto_alergeno pa

                    INNER JOIN alergeno a
                        ON pa.alergeno_id = a.id

                    LEFT JOIN traduccion_alergeno ta
                        ON a.id = ta.alergeno_id
                        AND ta.idioma_codigo = ${idioma}
                        AND ta.idioma_codigo <> 'es'

                    WHERE pa.producto_id = p.id
                ),
                '[]'::jsonb
            ) AS alergenos

        FROM producto p

        LEFT JOIN traduccion_producto tp
            ON p.id = tp.producto_id
            AND tp.idioma_codigo = ${idioma}
            AND tp.idioma_codigo <> 'es'

        WHERE (
            ${id}::uuid IS NULL
            OR p.id = ${id}::uuid
        )

        AND (
            NOT ${soloDisponibles}::boolean
            OR p.disponible = TRUE
        )

        ORDER BY p.nombre
    `

    return productos as Producto[]
}

export async function obtenerProductos(
    idioma: Idioma = "es",
    soloDisponibles: boolean = true
): Promise<Producto[]> {

    return consultarProductos(idioma, soloDisponibles)
}

export async function obtenerProductoPorId(
    id: string,
    idioma: Idioma = "es",
    soloDisponibles: boolean = true
): Promise<Producto | null> {

    const productos = await consultarProductos(
        idioma,
        soloDisponibles,
        id
    )

    return productos[0] ?? null
}

function prepararRelacionesProducto(
    id: string,
    datos: DatosProducto
) {

    const consultasTamanos = datos.tamanos.map(tamano =>
        sql`
            INSERT INTO producto_tamano (
                producto_id,
                tamano_id,
                precio
            )
            SELECT
                p.id,
                ${tamano.tamanoId},
                ${tamano.precio}
            FROM producto p
            WHERE p.id = ${id}
        `
    )

    const consultasAlergenos = datos.alergenoIds.map(alergenoId =>
        sql`
            INSERT INTO producto_alergeno (
                producto_id,
                alergeno_id
            )
            SELECT
                p.id,
                ${alergenoId}
            FROM producto p
            WHERE p.id = ${id}
        `
    )

    return [
        ...consultasTamanos,
        ...consultasAlergenos
    ]
}


function prepararTraduccionProducto(
    id: string,
    datos: DatosProducto
) {

    const nombreEn = datos.nombreEn?.trim() || null
    const descripcionEn = datos.descripcionEn?.trim() || null

    if (nombreEn === null && descripcionEn === null) {
        return sql`
            DELETE FROM traduccion_producto
            WHERE producto_id = ${id}
            AND idioma_codigo = 'en'
        `
    }

    return sql`
        INSERT INTO traduccion_producto (
            producto_id,
            idioma_codigo,
            nombre,
            descripcion
        )
        SELECT
            p.id,
            'en',
            ${nombreEn},
            ${descripcionEn}
        FROM producto p
        WHERE p.id = ${id}

        ON CONFLICT (producto_id, idioma_codigo)
        DO UPDATE SET
            nombre = EXCLUDED.nombre,
            descripcion = EXCLUDED.descripcion
    `
}



export async function crearProducto(
    datos: DatosProducto
): Promise<Producto> {

    const id = randomUUID()

    const consultas = [
        sql`
            INSERT INTO producto (
                id,
                nombre,
                descripcion,
                categoria_id,
                precio,
                disponible,
                imagen
            )
            VALUES (
                ${id},
                ${datos.nombre},
                ${datos.descripcion},
                ${datos.categoriaId},
                ${datos.precio},
                ${datos.disponible},
                ${datos.imagen}
            )
        `,

        ...prepararRelacionesProducto(id, datos),

        prepararTraduccionProducto(id, datos)
    ]

    await sql.transaction(consultas)

    const producto = await obtenerProductoPorId(id, "es", false)

    if (!producto) {
        throw new Error("No se ha podido recuperar el producto creado")
    }

    return producto
}



export async function actualizarProducto(
    id: string,
    datos: DatosProducto
): Promise<Producto | null> {

    const consultas = [
        sql`
            UPDATE producto
            SET
                nombre = ${datos.nombre},
                descripcion = ${datos.descripcion},
                categoria_id = ${datos.categoriaId},
                precio = ${datos.precio},
                disponible = ${datos.disponible},
                imagen = ${datos.imagen}
            WHERE id = ${id}
            RETURNING id
        `,

        sql`
            DELETE FROM producto_tamano
            WHERE producto_id = ${id}
        `,

        sql`
            DELETE FROM producto_alergeno
            WHERE producto_id = ${id}
        `,

        ...prepararRelacionesProducto(id, datos),

        prepararTraduccionProducto(id, datos)
    ]

    const resultados = await sql.transaction(consultas)

    if (resultados[0].length === 0) {
        return null
    }

    return obtenerProductoPorId(id, "es", false)
}



export async function eliminarProducto(
    id: string
): Promise<boolean> {

    const productos = await sql`
        DELETE FROM producto
        WHERE id = ${id}
        RETURNING id
    `

    return productos.length > 0
}


export async function cambiarDisponibilidadProducto(
    id: string,
    disponible: boolean
): Promise<boolean> {

    const productos = await sql`
        UPDATE producto
        SET disponible = ${disponible}
        WHERE id = ${id}
        RETURNING id
    `

    return productos.length > 0
}


export interface ProductoAdmin extends Producto {
    nombreEn: string
    descripcionEn: string
}

interface TraduccionProducto {
    productoId: string
    nombre: string | null
    descripcion: string | null
}

async function consultarProductosAdmin(
    id: string | null = null
): Promise<ProductoAdmin[]> {

    const productos = await consultarProductos("es", false, id)

    const traducciones = await sql`
        SELECT
            producto_id AS "productoId",
            nombre,
            descripcion
        FROM traduccion_producto
        WHERE idioma_codigo = 'en'
        AND (
            ${id}::uuid IS NULL
            OR producto_id = ${id}::uuid
        )
    ` as TraduccionProducto[]

    return productos.map(producto => {

        const traduccion = traducciones.find(
            traduccion => traduccion.productoId === producto.id
        )

        return {
            ...producto,
            nombreEn: traduccion?.nombre ?? "",
            descripcionEn: traduccion?.descripcion ?? ""
        }
    })
}

export async function obtenerProductosAdmin(): Promise<ProductoAdmin[]> {

    return consultarProductosAdmin()
}

export async function obtenerProductoAdminPorId(
    id: string
): Promise<ProductoAdmin | null> {

    const productos = await consultarProductosAdmin(id)

    return productos[0] ?? null
}