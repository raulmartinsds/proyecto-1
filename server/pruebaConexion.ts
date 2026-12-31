import { sql } from "./lib/db.js"
import {obtenerCategorias,obtenerCategoriaPorId,crearCategoria,actualizarCategoria,eliminarCategoria} from "./repositories/categoriasRepository.js"
import {obtenerProductos,obtenerProductoPorId,crearProducto,actualizarProducto,eliminarProducto,cambiarDisponibilidadProducto, DatosProducto} from "./repositories/productosRepository.js"
import {obtenerProductosAdmin} from "./repositories/productosRepository.js"
import {obtenerTamanos,obtenerAlergenos,obtenerIdiomas} from "./repositories/catalogosRepository.js"
import {obtenerMenus,obtenerMenuPorFecha,obtenerHistorialMenus,obtenerPlatosRecordados} from "./repositories/menuDiarioRepository.js"
import {crearMenu,actualizarMenu,cambiarPublicacionMenu,eliminarMenu} from "./repositories/menuDiarioRepository.js"
import {crearPlatoMenu,actualizarPlatoMenu,cambiarDisponibilidadPlato,eliminarPlatoMenu} from "./repositories/menuDiarioRepository.js"
import {crearMenuCompleto,actualizarMenuCompleto} from "./repositories/menuDiarioRepository.js"

async function comprobarConexion() {
    try {
        const resultado = await sql`
            SELECT
                current_database() AS base_datos,
                COUNT(*)::int AS total_productos
            FROM producto
        `

        console.log("Conexión realizada correctamente")
        console.log(resultado)

        const categoriasEs = await obtenerCategorias("es")
        console.log("Categorías en español:")
        console.table(categoriasEs)

        const categoriasEn = await obtenerCategorias("en")
        console.log("Categorías en inglés:")
        console.table(categoriasEn)

        if (categoriasEs.length > 0) {
            const categoria = await obtenerCategoriaPorId(categoriasEs[0].id)

            console.log("Categoría encontrada:")
            console.log(categoria)
        }

        const categoriaInexistente = await obtenerCategoriaPorId(
            "00000000-0000-0000-0000-000000000000"
        )

        console.log("Categoría inexistente:")
        console.log(categoriaInexistente)

        const categoriaCreada = await crearCategoria({
            nombre: `Categoría de prueba ${Date.now()}`,
            descripcion: "Categoría temporal para comprobar el repository",
            seccion: "carta",
            nombreEn: "Test category"
        })

        console.log("Categoría creada:")
        console.log(categoriaCreada)

        try {
            const categoriaActualizada = await actualizarCategoria(
                categoriaCreada.id,
                {
                    nombre: "Categoría de prueba editada",
                    descripcion: "Descripción actualizada",
                    seccion: "desayunos",
                    nombreEn: "Updated test category"
                }
            )

            console.log("Categoría actualizada:")
            console.log(categoriaActualizada)

            const categoriaGuardada = await obtenerCategoriaPorId(
                categoriaCreada.id
            )

            console.log("Categoría recuperada de PostgreSQL:")
            console.log(categoriaGuardada)

            const categoriaIngles = await obtenerCategoriaPorId(
                categoriaCreada.id,
                "en"
            )

            console.log("Categoría traducida:")
            console.log(categoriaIngles)
        }
        
        finally {
            const eliminada = await eliminarCategoria(categoriaCreada.id)

            console.log("Categoría eliminada:", eliminada)
        }

        const comprobacion = await obtenerCategoriaPorId(categoriaCreada.id)

        console.log("Comprobación de eliminación:", comprobacion)


        const productos = await obtenerProductos("es")

        console.log("Total de productos:", productos.length)

        const bocadillo = productos.find(
            producto => producto.nombre === "Bocadillo de tortilla"
        )

        console.log("Bocadillo completo:")
        console.dir(bocadillo, { depth: null })

        if (bocadillo) {
            const productoEn = await obtenerProductoPorId(
                bocadillo.id,
                "en"
            )

            console.log("Bocadillo en inglés:")
            console.dir(productoEn, { depth: null })
        }

        if (!bocadillo || !bocadillo.tamanos.length || !bocadillo.alergenos.length) {
            throw new Error("No existen los datos necesarios para realizar la prueba")
        }

        const datosPrueba: DatosProducto = {
            nombre: `Producto temporal ${Date.now()}`,
            descripcion: "Producto de prueba",
            nombreEn: "Test product",
            descripcionEn: "Temporary product",
            categoriaId: bocadillo.categoriaId,
            precio: 4,
            imagen: null,
            disponible: true,
            alergenoIds: [
                bocadillo.alergenos[0].id
            ],
            tamanos: [
                {
                    tamanoId: bocadillo.tamanos[0].id,
                    precio: 4
                }
            ]
        }

        const productoCreado = await crearProducto(datosPrueba)

        console.log("Producto creado:")
        console.dir(productoCreado, { depth: null })

        try {
            const productoActualizado = await actualizarProducto(
                productoCreado.id,
                {
                    ...datosPrueba,
                    nombre: "Producto temporal editado",
                    nombreEn: "Updated test product",
                    precio: 5.50,
                    tamanos: [],
                    alergenoIds: []
                }
            )

            console.log("Producto actualizado:")
            console.dir(productoActualizado, { depth: null })

            const cambioDisponibilidad = await cambiarDisponibilidadProducto(
                productoCreado.id,
                false
            )

            console.log("Disponibilidad modificada:", cambioDisponibilidad)

            const productoPublico = await obtenerProductoPorId(
                productoCreado.id,
                "es",
                true
            )

            console.log("Producto en carta pública:", productoPublico)

            const productoAdmin = await obtenerProductoPorId(
                productoCreado.id,
                "en",
                false
            )

            console.log("Producto en administración:")
            console.dir(productoAdmin, { depth: null })

        } finally {
            const eliminado = await eliminarProducto(productoCreado.id)

            console.log("Producto eliminado:", eliminado)
        }

        console.log(
            "Comprobación de eliminación:",
            await obtenerProductoPorId(productoCreado.id, "es", false)
        )

        const productosAdmin = await obtenerProductosAdmin()

        console.log("Productos de administración:", productosAdmin.length)

        console.dir(
            productosAdmin.find(
                producto => producto.nombre === "Bocadillo de tortilla"
            ),
            { depth: null }
        )

        console.log("Tamaños disponibles:")
        console.table(await obtenerTamanos())

        console.log("Alérgenos en español:")
        console.table(await obtenerAlergenos("es"))

        console.log("Alérgenos en inglés:")
        console.table(await obtenerAlergenos("en"))

        console.log("Idiomas disponibles:")
        console.table(await obtenerIdiomas())

        console.log("Menús almacenados:")
        console.dir(await obtenerMenus(), { depth: null })

        console.log("Menú de ejemplo en español:")
        console.dir(
            await obtenerMenuPorFecha("2026-12-22", "es", true),
            { depth: null }
        )

        console.log("Menú de ejemplo en inglés:")
        console.dir(
            await obtenerMenuPorFecha("2026-12-22", "en", true),
            { depth: null }
        )

        console.log("Historial de ejemplo:")
        console.table(
            (await obtenerHistorialMenus(
                "2026-12-31",
                "2026-12-21"
            )).map(menu => ({
                fecha: menu.fecha,
                precio: menu.precio,
                publicado: menu.publicado,
                totalPlatos: menu.platos.length
            }))
        )

        console.log("Platos recordados:")
        console.table(await obtenerPlatosRecordados())

        console.log("Primeros platos recordados:")
        console.table(await obtenerPlatosRecordados("primero"))


        const fechaPrueba = "2099-12-31"

        const menuCreado = await crearMenu({
            fecha: fechaPrueba,
            precio: null,
            imagen: null
        })

        console.log("Menú creado como borrador:")
        console.log(menuCreado)

        try {
            const menuPublicoAntes = await obtenerMenuPorFecha(
                fechaPrueba,
                "es",
                true
            )

            console.log("Menú público antes de publicar:", menuPublicoAntes)

            const menuActualizado = await actualizarMenu(
                menuCreado.id,
                {
                    precio: 16.90,
                    imagen: "https://example.invalid/menu-prueba.jpg"
                }
            )

            console.log("Menú actualizado:")
            console.log(menuActualizado)

            const menuPublicado = await cambiarPublicacionMenu(
                menuCreado.id,
                true
            )

            console.log("Menú publicado:")
            console.log(menuPublicado)

            const menuPublico = await obtenerMenuPorFecha(
                fechaPrueba,
                "es",
                true
            )

            console.log("Menú público:")
            console.log(menuPublico)

            await cambiarPublicacionMenu(menuCreado.id, false)

            console.log(
                "Menú público después de despublicar:",
                await obtenerMenuPorFecha(fechaPrueba, "es", true)
            )

        } finally {
            console.log(
                "Menú eliminado:",
                await eliminarMenu(menuCreado.id)
            )
        }

        console.log(
            "Comprobación de eliminación:",
            await obtenerMenuPorFecha(fechaPrueba)
        )

        const nombrePlatoPrueba = `Plato temporal ${Date.now()}`

        const menuPruebaPlatos = await crearMenu({
            fecha: "2099-12-30",
            precio: 16.90,
            imagen: null
        })

        try {
            const alergenosDisponibles = await obtenerAlergenos("es")

            const platoCreado = await crearPlatoMenu(
                menuPruebaPlatos.id,
                {
                    nombre: nombrePlatoPrueba,
                    nombreEn: "Test dish",
                    tipo: "primero",
                    disponible: true,
                    alergenoIds: [alergenosDisponibles[0].id]
                }
            )

            console.log("Plato creado:")
            console.dir(platoCreado, { depth: null })

            const platoActualizado = await actualizarPlatoMenu(
                menuPruebaPlatos.id,
                platoCreado.id,
                {
                    nombre: nombrePlatoPrueba,
                    nombreEn: "Updated test dish",
                    tipo: "primero",
                    disponible: true,
                    alergenoIds: []
                }
            )

            console.log("Plato actualizado:")
            console.dir(platoActualizado, { depth: null })

            console.log(
                "Disponibilidad modificada:",
                await cambiarDisponibilidadPlato(
                    menuPruebaPlatos.id,
                    platoCreado.id,
                    false
                )
            )

            const menuActualizado = await obtenerMenuPorFecha(
                "2099-12-30"
            )

            console.log("Menú con plato desactivado:")
            console.dir(menuActualizado, { depth: null })

            console.log(
                "Plato eliminado:",
                await eliminarPlatoMenu(
                    menuPruebaPlatos.id,
                    platoCreado.id
                )
            )

            const recordados = await obtenerPlatosRecordados("primero")

            const platoRecordado = recordados.find(
                plato => plato.nombre === nombrePlatoPrueba
            )

            console.log("Plato conservado para autocompletado:")
            console.log(platoRecordado)

        } finally {
            await eliminarMenu(menuPruebaPlatos.id)

            await sql`
                DELETE FROM plato_recordado
                WHERE nombre = ${nombrePlatoPrueba}
                AND tipo = 'primero'
            `
        }

        const nombrePrimeroPrueba = `Primero temporal ${Date.now()}`
        const nombreSegundoPrueba = `Segundo temporal ${Date.now()}`

        const menuCompleto = await crearMenuCompleto({
            fecha: "2099-12-29",
            precio: 16.90,
            imagen: null,
            platos: [
                {
                    nombre: nombrePrimeroPrueba,
                    nombreEn: "Test starter",
                    tipo: "primero",
                    disponible: true,
                    alergenoIds: []
                },
                {
                    nombre: nombreSegundoPrueba,
                    nombreEn: "Test main course",
                    tipo: "segundo",
                    disponible: true,
                    alergenoIds: []
                }
            ]
        })

        console.log("Menú completo creado:")
        console.dir(menuCompleto, { depth: null })

        try {
            const menuEditado = await actualizarMenuCompleto(
                menuCompleto.id,
                {
                    precio: 17.50,
                    imagen: null,
                    platos: menuCompleto.platos.map(plato => ({
                        id: plato.id,
                        nombre: plato.nombre,
                        nombreEn: plato.nombreEn,
                        tipo: plato.tipo,
                        disponible: plato.disponible,
                        alergenoIds: plato.alergenos.map(
                            alergeno => alergeno.id
                        )
                    }))
                }
            )

            console.log("Menú completo actualizado:")
            console.dir(menuEditado, { depth: null })

        } finally {
            await eliminarMenu(menuCompleto.id)

            await sql`
                DELETE FROM plato_recordado
                WHERE nombre IN (
                    ${nombrePrimeroPrueba},
                    ${nombreSegundoPrueba}
                )
            `
        }

    } catch (error) {
        console.error("Error durante la prueba de persistencia")
        process.exitCode = 1
    }
}

comprobarConexion()