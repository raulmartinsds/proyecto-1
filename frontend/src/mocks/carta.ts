import type { Categoria, Producto, Alergeno } from "../types/carta"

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