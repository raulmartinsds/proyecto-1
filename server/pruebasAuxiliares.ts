import { sql } from "./lib/db.js"

import {
    obtenerTamanos,
    actualizarSuplementoTamano
} from "./repositories/catalogosRepository.js"

import {
    crearMenu,
    obtenerMenus,
    obtenerMenuPorId,
    eliminarMenu,
    eliminarMenusAnterioresA
} from "./repositories/menuDiarioRepository.js"

async function comprobarSuplemento() {

    const tamanos = await sql`
        INSERT INTO tamano (nombre, precio_extra)
        VALUES (${"Tamaño temporal " + Date.now()}, 0.50)
        RETURNING id
    `

    const id = tamanos[0].id

    try {

        const actualizado = await actualizarSuplementoTamano(id, 1.25)

        console.log("Tamaño actualizado:", actualizado)

        const tamanosActuales = await obtenerTamanos()

        const encontrado = tamanosActuales.find(
            tamano => tamano.id === id
        )

        if (encontrado?.precioExtra !== 1.25) {
            throw new Error("No se ha actualizado el suplemento")
        }

        console.log("Actualización del suplemento: correcta")

    } finally {

        await sql`
            DELETE FROM tamano
            WHERE id = ${id}
        `
    }
}

async function comprobarLimpiezaHistorial() {

    const fechaAntigua = "1900-01-01"
    const fechaLimite = "1900-01-03"

    const menusExistentes = await obtenerMenus()

    if (menusExistentes.some(menu => menu.fecha <= fechaLimite)) {
        throw new Error("Existen menús anteriores a la fecha de prueba")
    }

    const idsPrueba: string[] = []

    try {

        const antiguo = await crearMenu({
            fecha: fechaAntigua,
            precio: 16.90,
            imagen: null
        })

        idsPrueba.push(antiguo.id)

        const reciente = await crearMenu({
            fecha: fechaLimite,
            precio: 17.50,
            imagen: null
        })

        idsPrueba.push(reciente.id)

        const eliminados = await eliminarMenusAnterioresA(fechaLimite)

        const menuAntiguo = await obtenerMenuPorId(antiguo.id)
        const menuReciente = await obtenerMenuPorId(reciente.id)

        console.log("Menús eliminados:", eliminados)
        console.log("Menú antiguo:", menuAntiguo)
        console.log("Menú conservado:", menuReciente)

        if (eliminados !== 1 || menuAntiguo !== null || !menuReciente) {
            throw new Error("La limpieza del historial no es correcta")
        }

        console.log("Limpieza del historial: correcta")

    } finally {

        for (const id of idsPrueba) {
            await eliminarMenu(id)
        }
    }
}

async function realizarPruebas() {

    try {

        await comprobarSuplemento()
        await comprobarLimpiezaHistorial()

        console.log("Todas las pruebas auxiliares son correctas")

    } catch (error) {

        console.error(error instanceof Error ? error.message : "Error desconocido")
        process.exitCode = 1
    }
}

realizarPruebas()