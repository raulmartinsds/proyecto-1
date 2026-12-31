import { sql } from "../lib/db.js"
import type { Alergeno } from "./productosRepository.js"
import { randomUUID } from "node:crypto"

type Idioma = "es" | "en"

export type TipoPlato = "primero" | "segundo" | "postre"

export interface PlatoMenu {
    id: string
    nombre: string
    nombreEn: string
    tipo: TipoPlato
    disponible: boolean
    alergenos: Alergeno[]
}

export interface MenuDiario {
    id: string
    fecha: string
    precio: number | null
    publicado: boolean
    imagen: string | null
    platos: PlatoMenu[]
}

interface FiltrosMenu {
    id?: string
    fecha?: string
    desde?: string
    hasta?: string
    soloPublicados?: boolean
}

export interface DatosMenuDiario {
    fecha: string
    precio: number | null
    imagen: string | null
}

export interface DatosPlatoMenu {
    nombre: string
    nombreEn: string | null
    tipo: TipoPlato
    disponible: boolean
    alergenoIds: string[]
}

export type DatosPlatoCompleto = DatosPlatoMenu & {
    id?: string
}

export type DatosMenuCompleto = DatosMenuDiario & {
    platos: DatosPlatoCompleto[]
}

export type DatosActualizacionMenu = Omit<DatosMenuDiario, "fecha">

async function consultarMenus(
    idioma: Idioma,
    filtros: FiltrosMenu = {}
): Promise<MenuDiario[]> {

    const id = filtros.id ?? null
    const fecha = filtros.fecha ?? null
    const desde = filtros.desde ?? null
    const hasta = filtros.hasta ?? null
    const soloPublicados = filtros.soloPublicados ?? false

    const menus = await sql`
        SELECT
            m.id,
            m.fecha::text AS fecha,
            m.precio::double precision AS precio,
            m.publicado,
            m.imagen,

            COALESCE(
                (
                    SELECT jsonb_agg(
                        jsonb_build_object(
                            'id', p.id,
                            'nombre',
                                CASE
                                    WHEN ${idioma} = 'en'
                                    THEN COALESCE(tp.nombre, p.nombre)
                                    ELSE p.nombre
                                END,

                            'nombreEn', COALESCE(tp.nombre, ''),
                            'tipo', p.tipo,
                            'disponible', p.disponible,

                            'alergenos', COALESCE(
                                (
                                    SELECT jsonb_agg(
                                        jsonb_build_object(
                                            'id', a.id,
                                            'nombre', COALESCE(ta.nombre, a.nombre)
                                        )
                                        ORDER BY a.nombre
                                    )
                                    FROM plato_menu_alergeno pma

                                    INNER JOIN alergeno a
                                        ON pma.alergeno_id = a.id

                                    LEFT JOIN traduccion_alergeno ta
                                        ON a.id = ta.alergeno_id
                                        AND ta.idioma_codigo = ${idioma}
                                        AND ta.idioma_codigo <> 'es'

                                    WHERE pma.plato_menu_id = p.id
                                ),
                                '[]'::jsonb
                            )
                        )
                        ORDER BY
                            CASE p.tipo
                                WHEN 'primero' THEN 1
                                WHEN 'segundo' THEN 2
                                WHEN 'postre' THEN 3
                            END,
                            p.nombre
                    )

                    FROM plato_menu p

                    LEFT JOIN traduccion_plato_menu tp
                        ON p.id = tp.plato_menu_id
                        AND tp.idioma_codigo = 'en'

                    WHERE p.menu_diario_id = m.id
                ),
                '[]'::jsonb
            ) AS platos

        FROM menu_diario m

        WHERE (
            ${id}::uuid IS NULL
            OR m.id = ${id}::uuid
        )

        AND (
            ${fecha}::date IS NULL
            OR m.fecha = ${fecha}::date
        )

        AND (
            ${desde}::date IS NULL
            OR m.fecha >= ${desde}::date
        )

        AND (
            ${hasta}::date IS NULL
            OR m.fecha < ${hasta}::date
        )

        AND (
            NOT ${soloPublicados}::boolean
            OR m.publicado = TRUE
        )

        ORDER BY m.fecha DESC
    `

    return menus as MenuDiario[]
}

export async function obtenerMenus(
    idioma: Idioma = "es"
): Promise<MenuDiario[]> {

    return consultarMenus(idioma)
}

export async function obtenerMenuPorId(
    id: string,
    idioma: Idioma = "es"
): Promise<MenuDiario | null> {

    const menus = await consultarMenus(idioma, { id })

    return menus[0] ?? null
}

export async function obtenerMenuPorFecha(
    fecha: string,
    idioma: Idioma = "es",
    soloPublicados: boolean = false
): Promise<MenuDiario | null> {

    const menus = await consultarMenus(idioma, {
        fecha,
        soloPublicados
    })

    return menus[0] ?? null
}

export async function obtenerHistorialMenus(
    fechaHoy: string,
    fechaLimite: string
): Promise<MenuDiario[]> {

    return consultarMenus("es", {
        desde: fechaLimite,
        hasta: fechaHoy
    })
}


export interface PlatoRecordado {
    id: string
    nombre: string
    nombreEn: string
    tipo: TipoPlato
}

export async function obtenerPlatosRecordados(
    tipo?: TipoPlato
): Promise<PlatoRecordado[]> {

    const filtroTipo = tipo ?? null

    const platos = await sql`
        SELECT
            p.id,
            p.nombre,
            COALESCE(t.nombre, '') AS "nombreEn",
            p.tipo
        FROM plato_recordado p

        LEFT JOIN traduccion_plato_recordado t
            ON p.id = t.plato_recordado_id
            AND t.idioma_codigo = 'en'

        WHERE (
            ${filtroTipo}::text IS NULL
            OR p.tipo = ${filtroTipo}::text
        )

        ORDER BY p.nombre
    `

    return platos as PlatoRecordado[]
}



export async function crearMenu(
    datos: DatosMenuDiario
): Promise<MenuDiario> {

    const menus = await sql`
        INSERT INTO menu_diario (
            fecha,
            precio,
            imagen,
            publicado
        )
        VALUES (
            ${datos.fecha},
            ${datos.precio},
            ${datos.imagen},
            FALSE
        )
        RETURNING id
    `

    const menu = await obtenerMenuPorId(menus[0].id)

    if (!menu) {
        throw new Error("No se ha podido recuperar el menú creado")
    }

    return menu
}



export async function actualizarMenu(
    id: string,
    datos: DatosActualizacionMenu
): Promise<MenuDiario | null> {

    const menus = await sql`
        UPDATE menu_diario
        SET
            precio = ${datos.precio},
            imagen = ${datos.imagen}
        WHERE id = ${id}
        RETURNING id
    `

    if (menus.length === 0) {
        return null
    }

    return obtenerMenuPorId(id)
}



export async function cambiarPublicacionMenu(
    id: string,
    publicado: boolean
): Promise<MenuDiario | null> {

    const menus = await sql`
        UPDATE menu_diario
        SET publicado = ${publicado}
        WHERE id = ${id}
        RETURNING id
    `

    if (menus.length === 0) {
        return null
    }

    return obtenerMenuPorId(id)
}



export async function eliminarMenu(
    id: string
): Promise<boolean> {

    const menus = await sql`
        DELETE FROM menu_diario
        WHERE id = ${id}
        RETURNING id
    `

    return menus.length > 0
}



export async function eliminarMenusAnterioresA(
    fechaLimite: string
): Promise<number> {

    const menus = await sql`
        DELETE FROM menu_diario
        WHERE fecha < ${fechaLimite}::date
        RETURNING id
    `

    return menus.length
}


function prepararRelacionesPlato(
    menuId: string,
    platoId: string,
    datos: DatosPlatoMenu
) {

    const nombreEn = datos.nombreEn?.trim() || null

    const consultas = [
        sql`
            DELETE FROM plato_menu_alergeno pma
            USING plato_menu p
            WHERE pma.plato_menu_id = p.id
            AND p.id = ${platoId}
            AND p.menu_diario_id = ${menuId}
        `
    ]

    const consultasAlergenos = datos.alergenoIds.map(alergenoId =>
        sql`
            INSERT INTO plato_menu_alergeno (
                plato_menu_id,
                alergeno_id
            )
            SELECT
                p.id,
                ${alergenoId}
            FROM plato_menu p
            WHERE p.id = ${platoId}
            AND p.menu_diario_id = ${menuId}
        `
    )

    consultas.push(...consultasAlergenos)

    if (nombreEn) {
        consultas.push(
            sql`
                INSERT INTO traduccion_plato_menu (
                    plato_menu_id,
                    idioma_codigo,
                    nombre
                )
                SELECT
                    p.id,
                    'en',
                    ${nombreEn}
                FROM plato_menu p
                WHERE p.id = ${platoId}
                AND p.menu_diario_id = ${menuId}

                ON CONFLICT (plato_menu_id, idioma_codigo)
                DO UPDATE SET nombre = EXCLUDED.nombre
            `
        )
    } else {
        consultas.push(
            sql`
                DELETE FROM traduccion_plato_menu t
                USING plato_menu p
                WHERE t.plato_menu_id = p.id
                AND p.id = ${platoId}
                AND p.menu_diario_id = ${menuId}
                AND t.idioma_codigo = 'en'
            `
        )
    }

    consultas.push(
        sql`
            INSERT INTO plato_recordado (
                nombre,
                tipo
            )
            SELECT
                nombre,
                tipo
            FROM plato_menu
            WHERE id = ${platoId}
            AND menu_diario_id = ${menuId}

            ON CONFLICT DO NOTHING
        `
    )

    consultas.push(
        sql`
            INSERT INTO traduccion_plato_recordado (
                plato_recordado_id,
                idioma_codigo,
                nombre
            )
            SELECT
                pr.id,
                'en',
                tp.nombre
            FROM plato_menu p

            INNER JOIN plato_recordado pr
                ON LOWER(TRIM(pr.nombre)) = LOWER(TRIM(p.nombre))
                AND pr.tipo = p.tipo

            INNER JOIN traduccion_plato_menu tp
                ON p.id = tp.plato_menu_id
                AND tp.idioma_codigo = 'en'

            WHERE p.id = ${platoId}
            AND p.menu_diario_id = ${menuId}

            ON CONFLICT (plato_recordado_id, idioma_codigo)
            DO UPDATE SET nombre = EXCLUDED.nombre
        `
    )

    return consultas
}


export async function crearPlatoMenu(
    menuId: string,
    datos: DatosPlatoMenu
): Promise<PlatoMenu> {

    const platoId = randomUUID()

    const consultas = [
        sql`
            INSERT INTO plato_menu (
                id,
                menu_diario_id,
                nombre,
                tipo,
                disponible
            )
            VALUES (
                ${platoId},
                ${menuId},
                ${datos.nombre},
                ${datos.tipo},
                ${datos.disponible}
            )
        `,

        ...prepararRelacionesPlato(menuId, platoId, datos)
    ]

    await sql.transaction(consultas)

    const menu = await obtenerMenuPorId(menuId)

    const plato = menu?.platos.find(
        plato => plato.id === platoId
    )

    if (!plato) {
        throw new Error("No se ha podido recuperar el plato creado")
    }

    return plato
}



export async function actualizarPlatoMenu(
    menuId: string,
    platoId: string,
    datos: DatosPlatoMenu
): Promise<PlatoMenu | null> {

    const consultas = [
        sql`
            UPDATE plato_menu
            SET
                nombre = ${datos.nombre},
                tipo = ${datos.tipo},
                disponible = ${datos.disponible}
            WHERE id = ${platoId}
            AND menu_diario_id = ${menuId}
            RETURNING id
        `,

        ...prepararRelacionesPlato(menuId, platoId, datos)
    ]

    const resultados = await sql.transaction(consultas)

    if (resultados[0].length === 0) {
        return null
    }

    const menu = await obtenerMenuPorId(menuId)

    return menu?.platos.find(
        plato => plato.id === platoId
    ) ?? null
}


export async function cambiarDisponibilidadPlato(
    menuId: string,
    platoId: string,
    disponible: boolean
): Promise<boolean> {

    const platos = await sql`
        UPDATE plato_menu
        SET disponible = ${disponible}
        WHERE id = ${platoId}
        AND menu_diario_id = ${menuId}
        RETURNING id
    `

    return platos.length > 0
}


export async function eliminarPlatoMenu(
    menuId: string,
    platoId: string
): Promise<boolean> {

    const platos = await sql`
        DELETE FROM plato_menu
        WHERE id = ${platoId}
        AND menu_diario_id = ${menuId}
        RETURNING id
    `

    return platos.length > 0
}


function prepararPlatosMenuCompleto(
    menuId: string,
    platos: DatosPlatoCompleto[],
    conservarIds: boolean
) {

    return platos.flatMap(plato => {

        const platoId = conservarIds
            ? plato.id ?? randomUUID()
            : randomUUID()

        return [
            sql`
                INSERT INTO plato_menu (
                    id,
                    menu_diario_id,
                    nombre,
                    tipo,
                    disponible
                )
                SELECT
                    ${platoId},
                    m.id,
                    ${plato.nombre},
                    ${plato.tipo},
                    ${plato.disponible}
                FROM menu_diario m
                WHERE m.id = ${menuId}
            `,

            ...prepararRelacionesPlato(
                menuId,
                platoId,
                plato
            )
        ]
    })
}


export async function crearMenuCompleto(
    datos: DatosMenuCompleto
): Promise<MenuDiario> {

    const menuId = randomUUID()

    const consultas = [
        sql`
            INSERT INTO menu_diario (
                id,
                fecha,
                precio,
                imagen,
                publicado
            )
            VALUES (
                ${menuId},
                ${datos.fecha},
                ${datos.precio},
                ${datos.imagen},
                FALSE
            )
        `,

        ...prepararPlatosMenuCompleto(
            menuId,
            datos.platos,
            false
        )
    ]

    await sql.transaction(consultas)

    const menu = await obtenerMenuPorId(menuId)

    if (!menu) {
        throw new Error("No se ha podido recuperar el menú creado")
    }

    return menu
}



export async function actualizarMenuCompleto(
    id: string,
    datos: Omit<DatosMenuCompleto, "fecha">
): Promise<MenuDiario | null> {

    const consultas = [
        sql`
            UPDATE menu_diario
            SET
                precio = ${datos.precio},
                imagen = ${datos.imagen},
                publicado = FALSE
            WHERE id = ${id}
            RETURNING id
        `,

        sql`
            DELETE FROM plato_menu
            WHERE menu_diario_id = ${id}
        `,

        ...prepararPlatosMenuCompleto(
            id,
            datos.platos,
            true
        )
    ]

    const resultados = await sql.transaction(consultas)

    if (resultados[0].length === 0) {
        return null
    }

    return obtenerMenuPorId(id)
}