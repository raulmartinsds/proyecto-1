import type { Categoria, Producto, Alergeno, TamanoProducto } from "../types/carta"
import type { Idioma } from "../types/idiomas"

export const categoriasMock: Categoria[] = [
    {
        id: "1",
        nombre: "Raciones",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "2",
        nombre: "Bocadillos",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "3",
        nombre: "Vinos blancos",
        descripcion: null,
        seccion: "vinos"
    },
    {
        id: "4",
        nombre: "Desayunos",
        descripcion: null,
        seccion: "desayunos"
    }
]

export const alergenosMock: Alergeno[] = [
    { id: "1", nombre: "Cereales con gluten" },
    { id: "2", nombre: "Crustáceos" },
    { id: "3", nombre: "Huevos" },
    { id: "4", nombre: "Pescado" },
    { id: "5", nombre: "Cacahuetes" },
    { id: "6", nombre: "Soja" },
    { id: "7", nombre: "Leche" },
    { id: "8", nombre: "Frutos de cáscara" },
    { id: "9", nombre: "Apio" },
    { id: "10", nombre: "Mostaza" },
    { id: "11", nombre: "Sésamo" },
    { id: "12", nombre: "Dióxido de azufre y sulfitos" },
    { id: "13", nombre: "Altramuces" },
    { id: "14", nombre: "Moluscos" }
]

// Datos simulados para el desarrollo.
// Los precios y alérgenos deben verificarse antes de publicar la carta real.

export const productosMock: Producto[] = [
    {
        id: "1",
        nombre: "Ración de Patatas Bravas",
        descripcion: "Patatas fritas con salsa brava",
        categoriaId: "1",
        alergenos: [],
        tamanos: [],
        disponible: true,
        precio: 5.99,
        imagen: null
    },
    {
        id: "2",
        nombre: "Bocadillo de Jamón",
        descripcion: "Bocadillo con jamón serrano",
        categoriaId: "2",
        alergenos: [
            alergenosMock[0],
            alergenosMock[2]
        ],
        tamanos: [
            { id: "1", nombre: "Pulga", precio: 3.75, precioExtra: 0.50 },
            { id: "2", nombre: "Montado", precio: 4.50, precioExtra: 0.50 },
            { id: "3", nombre: "Bocadillo XXL", precio: 5.50, precioExtra: 1 }
        ],
        disponible: true,
        precio: 3.75,
        imagen: null
    },
    {
        id: "3",
        nombre: "Vino Blanco Verdejo",
        descripcion: "Vino blanco de la región de Rueda",
        categoriaId: "3",
        alergenos: [],
        tamanos: [
            { id: "4", nombre: "Copa", precio: 3, precioExtra: 0 },
            { id: "5", nombre: "Botella", precio: 12, precioExtra: 0 }
        ],
        disponible: true,
        precio: 3,
        imagen: null
    },
    {
        id: "4",
        nombre: "Desayuno Completo",
        descripcion: "Incluye café, tostada y zumo",
        categoriaId: "4",
        alergenos: [],
        tamanos: [],
        disponible: true,
        precio: 6.50,
        imagen: null
    }

    
]

const traduccionesCategoriasEn = [
    { categoriaId: "1", nombre: "Sharing plates" },
    { categoriaId: "2", nombre: "Sandwiches" },
    { categoriaId: "3", nombre: "White wines" },
    { categoriaId: "4", nombre: "Breakfast" }
]

const traduccionesProductosEn = [
    {
        productoId: "1",
        nombre: "Patatas bravas",
        descripcion: "Fried potatoes with spicy sauce"
    },
    {
        productoId: "2",
        nombre: "Ham sandwich",
        descripcion: "Sandwich with Serrano ham"
    },
    {
        productoId: "3",
        nombre: "Verdejo white wine",
        descripcion: "White wine from the Rueda region"
    },
    {
        productoId: "4",
        nombre: "Full breakfast",
        descripcion: "Includes coffee, toast and juice"
    }
]

const traduccionesAlergenosEn = [
    { id: "1", nombre: "Cereals containing gluten" },
    { id: "2", nombre: "Crustaceans" },
    { id: "3", nombre: "Eggs" },
    { id: "4", nombre: "Fish" },
    { id: "5", nombre: "Peanuts" },
    { id: "6", nombre: "Soybeans" },
    { id: "7", nombre: "Milk" },
    { id: "8", nombre: "Tree nuts" },
    { id: "9", nombre: "Celery" },
    { id: "10", nombre: "Mustard" },
    { id: "11", nombre: "Sesame seeds" },
    { id: "12", nombre: "Sulphur dioxide and sulphites" },
    { id: "13", nombre: "Lupin" },
    { id: "14", nombre: "Molluscs" }
]

const traduccionesTamanosEn = [
    { id: "4", nombre: "Glass" },
    { id: "5", nombre: "Bottle" }
]

export function obtenerCategoriasMock(idioma: Idioma): Categoria[] {
    if (idioma === "es") {
        return categoriasMock
    }

    return categoriasMock.map(categoria => {
        const traduccion = traduccionesCategoriasEn.find(
            traduccion => traduccion.categoriaId === categoria.id
        )

        return {
            ...categoria,
            nombre: traduccion?.nombre ?? categoria.nombre
        }
    })
}

export function obtenerProductosMock(idioma: Idioma): Producto[] {
    if (idioma === "es") {
        return productosMock
    }

    return productosMock.map(producto => {
        const traduccion = traduccionesProductosEn.find(
            traduccion => traduccion.productoId === producto.id
        )

        return {
            ...producto,
            nombre: traduccion?.nombre ?? producto.nombre,
            descripcion: traduccion?.descripcion ?? producto.descripcion,
            alergenos: traducirAlergenosMock(producto.alergenos, idioma),
            tamanos: traducirTamanosMock(producto.tamanos, idioma)
        }
    })
}

export function traducirAlergenosMock(alergenos: Alergeno[], idioma: Idioma): Alergeno[]{
    if(idioma==="es"){
        return alergenos
    }

    return alergenos.map(alergeno=>{
        const traduccion = traduccionesAlergenosEn.find(
            traduccion => traduccion.id===alergeno.id
        )

        return{
            ...alergeno,
            nombre: traduccion?.nombre ?? alergeno.nombre
        }
    })
}

export function traducirTamanosMock(tamanos:TamanoProducto[],idioma:Idioma):TamanoProducto[]{
    if(idioma==="es"){
        return tamanos
    }

    return tamanos.map(tamano=>{
        const traduccion = traduccionesTamanosEn.find(
            traduccion => traduccion.id ===tamano.id
        )

        return {
            ...tamano,
            nombre: traduccion?.nombre ?? tamano.nombre
        }
    })
}