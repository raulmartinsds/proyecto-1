import {
    crearCategoria,
    obtenerCategoriaPorId,
    eliminarCategoria
} from "./repositories/categoriasRepository.js"

const prefijo = "Categoría prueba persistencia "

async function comprobarPersistencia() {

    const operacion = process.argv[2]
    const id = process.argv[3]

    try {
        if (operacion === "crear") {

            const categoria = await crearCategoria({
                nombre: prefijo + Date.now(),
                descripcion: "Categoría temporal para comprobar la persistencia",
                seccion: "carta"
            })

            console.log("Categoría creada:")
            console.log(categoria)

            return
        }

        if (operacion !== "comprobar" && operacion !== "limpiar") {
            throw new Error("Operación no válida")
        }

        if (!id) {
            throw new Error("Debes indicar el ID de la categoría")
        }

        const categoria = await obtenerCategoriaPorId(id)

        if (!categoria) {
            throw new Error("No se ha encontrado la categoría")
        }

        if (!categoria.nombre.startsWith(prefijo)) {
            throw new Error("No es una categoría de prueba")
        }

        if (operacion === "comprobar") {
            console.log("Categoría recuperada de PostgreSQL:")
            console.log(categoria)
            console.log("Persistencia comprobada correctamente")
        }

        if (operacion === "limpiar") {
            const eliminada = await eliminarCategoria(id)

            console.log("Categoría eliminada:", eliminada)
            console.log("Comprobación:", await obtenerCategoriaPorId(id))
        }

    } catch (error) {
        console.error(error instanceof Error ? error.message : "Error desconocido")
        process.exitCode = 1
    }
}

comprobarPersistencia()