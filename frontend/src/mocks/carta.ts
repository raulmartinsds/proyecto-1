import type {
    Categoria,
    Producto,
    Alergeno,
    TamanoProducto
} from "../types/carta"

import type { Idioma } from "../types/idiomas"

// ==================== CATEGORÍAS ====================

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
        id: "5",
        nombre: "Pinchos",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "6",
        nombre: "Sándwiches",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "7",
        nombre: "Platos combinados",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "8",
        nombre: "Ensaladas",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "9",
        nombre: "Postres",
        descripcion: null,
        seccion: "carta"
    },
    {
        id: "4",
        nombre: "Desayunos",
        descripcion: null,
        seccion: "desayunos"
    },
    {
        id: "3",
        nombre: "Vinos blancos",
        descripcion: null,
        seccion: "vinos"
    },
    {
        id: "10",
        nombre: "Vinos tintos",
        descripcion: null,
        seccion: "vinos"
    },
    {
        id: "11",
        nombre: "Vinos rosados",
        descripcion: null,
        seccion: "vinos"
    }
]

// ==================== ALÉRGENOS ====================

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

// ==================== PRODUCTOS ====================

// Datos simulados exclusivamente para el desarrollo.
// Los precios, ingredientes y alérgenos deben verificarse
// antes de publicar la carta real.

export const productosMock: Producto[] = [

    // Raciones

    {
        id: "1",
        nombre: "Patatas bravas",
        descripcion: "Patatas fritas con salsa brava",
        categoriaId: "1",
        alergenos: [],
        tamanos: [],
        disponible: true,
        precio: 6.50,
        imagen: null
    },
    {
        id: "5",
        nombre: "Huevos rotos con jamón",
        descripcion: "Patatas fritas, huevos y jamón serrano",
        categoriaId: "1",
        alergenos: [alergenosMock[2]],
        tamanos: [],
        disponible: true,
        precio: 12.50,
        imagen: null
    },

    // Bocadillos

    {
        id: "2",
        nombre: "Bocadillo de jamón",
        descripcion: "Jamón serrano",
        categoriaId: "2",
        alergenos: [alergenosMock[0]],
        tamanos: [
            {
                id: "1",
                nombre: "Pulga",
                precio: 3.75,
                precioExtra: 0.50
            },
            {
                id: "2",
                nombre: "Montado",
                precio: 4.50,
                precioExtra: 0.50
            },
            {
                id: "3",
                nombre: "Bocadillo XXL",
                precio: 5.50,
                precioExtra: 1
            }
        ],
        disponible: true,
        precio: 3.75,
        imagen: null
    },
    {
        id: "6",
        nombre: "Bocadillo de tortilla",
        descripcion: "Tortilla de patatas casera",
        categoriaId: "2",
        alergenos: [
            alergenosMock[0],
            alergenosMock[2]
        ],
        tamanos: [
            {
                id: "1",
                nombre: "Pulga",
                precio: 3,
                precioExtra: 0.50
            },
            {
                id: "2",
                nombre: "Montado",
                precio: 4,
                precioExtra: 0.50
            },
            {
                id: "3",
                nombre: "Bocadillo XXL",
                precio: 5,
                precioExtra: 1
            }
        ],
        disponible: true,
        precio: 3,
        imagen: null
    },

    // Pinchos

    {
        id: "7",
        nombre: "Pincho de tortilla",
        descripcion: "Tortilla de patatas",
        categoriaId: "5",
        alergenos: [alergenosMock[2]],
        tamanos: [],
        disponible: true,
        precio: 3.50,
        imagen: null
    },

    // Sándwiches

    {
        id: "8",
        nombre: "Sándwich mixto",
        descripcion: "Jamón cocido y queso",
        categoriaId: "6",
        alergenos: [
            alergenosMock[0],
            alergenosMock[6]
        ],
        tamanos: [],
        disponible: true,
        precio: 4.50,
        imagen: null
    },

    // Platos combinados

    {
        id: "9",
        nombre: "Combinado de pollo",
        descripcion: "Pollo a la plancha, huevo frito, patatas y ensalada",
        categoriaId: "7",
        alergenos: [alergenosMock[2]],
        tamanos: [],
        disponible: true,
        precio: 12.50,
        imagen: null
    },

    // Ensaladas

    {
        id: "10",
        nombre: "Ensalada mixta",
        descripcion: "Lechuga, tomate, cebolla, atún y huevo",
        categoriaId: "8",
        alergenos: [
            alergenosMock[2],
            alergenosMock[3]
        ],
        tamanos: [],
        disponible: true,
        precio: 8.50,
        imagen: null
    },

    // Postres

    {
        id: "11",
        nombre: "Flan casero",
        descripcion: "Flan de huevo con caramelo",
        categoriaId: "9",
        alergenos: [
            alergenosMock[2],
            alergenosMock[6]
        ],
        tamanos: [],
        disponible: true,
        precio: 4,
        imagen: null
    },

    // Desayunos

    {
        id: "4",
        nombre: "Desayuno completo",
        descripcion: "Café con leche, tostada y zumo de naranja",
        categoriaId: "4",
        alergenos: [
            alergenosMock[0],
            alergenosMock[6]
        ],
        tamanos: [],
        disponible: true,
        precio: 6.50,
        imagen: null
    },

    // Vinos blancos

    {
        id: "3",
        nombre: "Verdejo",
        descripcion: "Vino blanco de Rueda",
        categoriaId: "3",
        alergenos: [alergenosMock[11]],
        tamanos: [
            {
                id: "4",
                nombre: "Copa",
                precio: 3,
                precioExtra: 0
            },
            {
                id: "5",
                nombre: "Botella",
                precio: 12,
                precioExtra: 0
            }
        ],
        disponible: true,
        precio: 3,
        imagen: null
    },

    // Vinos tintos

    {
        id: "12",
        nombre: "Rioja crianza",
        descripcion: "Vino tinto de Rioja",
        categoriaId: "10",
        alergenos: [alergenosMock[11]],
        tamanos: [
            {
                id: "4",
                nombre: "Copa",
                precio: 3.50,
                precioExtra: 0
            },
            {
                id: "5",
                nombre: "Botella",
                precio: 15,
                precioExtra: 0
            }
        ],
        disponible: true,
        precio: 3.50,
        imagen: null
    },

    // Vinos rosados

    {
        id: "13",
        nombre: "Rosado de Navarra",
        descripcion: "Vino rosado afrutado",
        categoriaId: "11",
        alergenos: [alergenosMock[11]],
        tamanos: [
            {
                id: "4",
                nombre: "Copa",
                precio: 3,
                precioExtra: 0
            },
            {
                id: "5",
                nombre: "Botella",
                precio: 12,
                precioExtra: 0
            }
        ],
        disponible: true,
        precio: 3,
        imagen: null
    }
]

// ==================== TRADUCCIONES DE CATEGORÍAS ====================

export const traduccionesCategoriasEn = [
    { categoriaId: "1", nombre: "Sharing plates" },
    { categoriaId: "2", nombre: "Baguette sandwiches" },
    { categoriaId: "3", nombre: "White wines" },
    { categoriaId: "4", nombre: "Breakfast" },
    { categoriaId: "5", nombre: "Small bites" },
    { categoriaId: "6", nombre: "Sandwiches" },
    { categoriaId: "7", nombre: "Combination plates" },
    { categoriaId: "8", nombre: "Salads" },
    { categoriaId: "9", nombre: "Desserts" },
    { categoriaId: "10", nombre: "Red wines" },
    { categoriaId: "11", nombre: "Rosé wines" }
]

// ==================== TRADUCCIONES DE PRODUCTOS ====================

export const traduccionesProductosEn = [
    {
        productoId: "1",
        nombre: "Patatas bravas",
        descripcion: "Fried potatoes with spicy sauce"
    },
    {
        productoId: "2",
        nombre: "Serrano ham baguette",
        descripcion: "Serrano ham"
    },
    {
        productoId: "3",
        nombre: "Verdejo",
        descripcion: "White wine from Rueda"
    },
    {
        productoId: "4",
        nombre: "Full breakfast",
        descripcion: "Coffee with milk, toast and orange juice"
    },
    {
        productoId: "5",
        nombre: "Broken eggs with Serrano ham",
        descripcion: "Fried potatoes, eggs and Serrano ham"
    },
    {
        productoId: "6",
        nombre: "Spanish omelette baguette",
        descripcion: "Homemade potato omelette"
    },
    {
        productoId: "7",
        nombre: "Spanish omelette portion",
        descripcion: "Spanish potato omelette"
    },
    {
        productoId: "8",
        nombre: "Ham and cheese sandwich",
        descripcion: "Cooked ham and cheese"
    },
    {
        productoId: "9",
        nombre: "Chicken combination plate",
        descripcion: "Grilled chicken, fried egg, chips and salad"
    },
    {
        productoId: "10",
        nombre: "Mixed salad",
        descripcion: "Lettuce, tomato, onion, tuna and egg"
    },
    {
        productoId: "11",
        nombre: "Homemade crème caramel",
        descripcion: "Egg custard with caramel"
    },
    {
        productoId: "12",
        nombre: "Rioja Crianza",
        descripcion: "Red wine from Rioja"
    },
    {
        productoId: "13",
        nombre: "Navarra rosé",
        descripcion: "Fruity rosé wine"
    }
]

// ==================== TRADUCCIONES DE ALÉRGENOS ====================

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

// ==================== TRADUCCIONES DE TAMAÑOS ====================

const traduccionesTamanosEn = [
    { id: "1", nombre: "Mini baguette" },
    { id: "2", nombre: "Small baguette" },
    { id: "3", nombre: "XXL baguette" },
    { id: "4", nombre: "Glass" },
    { id: "5", nombre: "Bottle" }
]

// ==================== FUNCIONES ====================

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

export function traducirAlergenosMock(
    alergenos: Alergeno[],
    idioma: Idioma
): Alergeno[] {

    if (idioma === "es") {
        return alergenos
    }

    return alergenos.map(alergeno => {
        const traduccion = traduccionesAlergenosEn.find(
            traduccion => traduccion.id === alergeno.id
        )

        return {
            ...alergeno,
            nombre: traduccion?.nombre ?? alergeno.nombre
        }
    })
}

export function traducirTamanosMock(
    tamanos: TamanoProducto[],
    idioma: Idioma
): TamanoProducto[] {

    if (idioma === "es") {
        return tamanos
    }

    return tamanos.map(tamano => {
        const traduccion = traduccionesTamanosEn.find(
            traduccion => traduccion.id === tamano.id
        )

        return {
            ...tamano,
            nombre: traduccion?.nombre ?? tamano.nombre
        }
    })
}