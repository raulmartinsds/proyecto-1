import { sql } from "./lib/db.js"

import {
    obtenerCodigoErrorDb,
    obtenerMensajeErrorDb
} from "./lib/erroresDb.js"

import {
    crearMenuCompleto,
    obtenerMenuPorFecha,
    obtenerPlatosRecordados,
    eliminarMenu
} from "./repositories/menuDiarioRepository.js"

async function comprobarSeguridad() {

    try {

        // Prueba 1: consultas parametrizadas

        const entrada = "Bocadillo de tortilla' OR '1'='1"

        const productos = await sql`
            SELECT id, nombre
            FROM producto
            WHERE nombre = ${entrada}
        `

        console.log("Resultados de la entrada de prueba:", productos)

        if (productos.length !== 0) {
            throw new Error("Resultado inesperado")
        }

        console.log("Consulta parametrizada: correcta")


        // Prueba 2: transacción fallida

        const fechaPrueba = "2099-12-28"

        const nombrePrimero = `Primero rollback ${Date.now()}`
        const nombreSegundo = `Segundo rollback ${Date.now()}`

        if (await obtenerMenuPorFecha(fechaPrueba)) {
            throw new Error("La fecha de prueba ya está ocupada")
        }

        try {

            let errorDetectado = false

            try {
                await crearMenuCompleto({
                    fecha: fechaPrueba,
                    precio: 16.90,
                    imagen: null,
                    platos: [
                        {
                            nombre: nombrePrimero,
                            nombreEn: null,
                            tipo: "primero",
                            disponible: true,
                            alergenoIds: []
                        },
                        {
                            nombre: nombreSegundo,
                            nombreEn: null,
                            tipo: "segundo",
                            disponible: true,
                            alergenoIds: [
                                "00000000-0000-0000-0000-000000000000"
                            ]
                        }
                    ]
                })

            } catch (error) {

                if (obtenerCodigoErrorDb(error) !== "23503") {
                    throw error
                }

                errorDetectado = true

                console.log("Error esperado:", obtenerCodigoErrorDb(error))
                console.log("Mensaje:", obtenerMensajeErrorDb(error))
            }

            const menu = await obtenerMenuPorFecha(fechaPrueba)

            const recordados = await obtenerPlatosRecordados()

            const sugerenciasCreadas = recordados.filter(
                plato => plato.nombre === nombrePrimero ||
                         plato.nombre === nombreSegundo
            )

            console.log("Menú después del error:", menu)
            console.log("Sugerencias después del error:", sugerenciasCreadas)

            if (
                !errorDetectado ||
                menu !== null ||
                sugerenciasCreadas.length !== 0
            ) {
                throw new Error("La transacción no ha funcionado como se esperaba")
            }

            console.log("Rollback automático: correcto")

        } finally {

            const menuRestante = await obtenerMenuPorFecha(fechaPrueba)

            if (menuRestante) {
                await eliminarMenu(menuRestante.id)
            }

            await sql`
                DELETE FROM plato_recordado
                WHERE nombre IN (${nombrePrimero}, ${nombreSegundo})
            `
        }

        console.log("Pruebas de seguridad finalizadas correctamente")

    } catch (error) {

        console.error(obtenerMensajeErrorDb(error))
        process.exitCode = 1

    }
}

comprobarSeguridad()