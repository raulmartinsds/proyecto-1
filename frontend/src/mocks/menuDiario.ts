import type { MenuDiario } from "../types/menuDiario"

export const menuDiarioMock: MenuDiario = {
    id:"1",
    fecha:"2026-12-23",
    precio:16.90,
    publicado: true,
    platos:[
        {id:"2",
        nombre:"Lentejas estofadas",
        tipo:"primero",
        disponible:true,
        alergenos:[]},

        {id:"3",
        nombre:"Ensalada mixta",
        tipo:"primero",
        disponible:true,
        alergenos:[]},

        {id:"4",
        nombre:"Sopa de cocido",
        tipo:"primero",
        disponible:true,
        alergenos:[]},

        {id:"5",
        nombre:"Pollo asado",
        tipo:"segundo",
        disponible:true,
        alergenos:[]},

        {id:"6",
        nombre:"Merluza a la plancha",
        tipo:"segundo",
        disponible:true,
        alergenos:[]},

        {id:"7",
        nombre:"Filete de ternera",
        tipo:"segundo",
        disponible:true,
        alergenos:[]},

        {id:"8",
        nombre:"Flan casero",
        tipo:"postre",
        disponible:true,
        alergenos:[
            {id:"3", nombre:"Huevo"}
        ]},

        {id:"9",
        nombre:"Arroz con leche",
        tipo:"postre",
        disponible:true,
        alergenos:[]},
    ]
}