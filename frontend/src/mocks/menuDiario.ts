import type { MenuDiario } from "../types/menuDiario"
import type { Idioma } from "../types/idiomas"
import { traducirAlergenosMock } from "./carta"

export const menuDiarioMock: MenuDiario = {
    id:"1",
    fecha:"2026-12-22",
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

export const menusDiariosMock: MenuDiario[]= [menuDiarioMock]

export const traduccionesPlatosEn = [
    { platoId: "2", nombre: "Lentil stew" },
    { platoId: "3", nombre: "Mixed salad" },
    { platoId: "4", nombre: "Spanish stew soup" },
    { platoId: "5", nombre: "Roast chicken" },
    { platoId: "6", nombre: "Grilled hake" },
    { platoId: "7", nombre: "Beef steak" },
    { platoId: "8", nombre: "Homemade caramel custard" },
    { platoId: "9", nombre: "Rice pudding" }
]

export function obtenerMenuDiarioMock(idioma: Idioma): MenuDiario {
    if (idioma === "es") {
        return menuDiarioMock
    }

    return {
        ...menuDiarioMock,
        platos: menuDiarioMock.platos.map(plato => {
            const traduccion = traduccionesPlatosEn.find(
                traduccion => traduccion.platoId === plato.id
            )

            return {
                ...plato,
                nombre: traduccion?.nombre ?? plato.nombre,
                alergenos: traducirAlergenosMock(plato.alergenos, idioma)
            }
        })
    }
}