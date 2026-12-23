import type { PlatoMenu } from "../../types/menuDiario";

export interface PropsSeccionMenu{
    titulo:string
    platos: PlatoMenu[]
}

function SeccionMenu({titulo,platos}:PropsSeccionMenu){
    return (
        <section className="space-y-5">
            <h2 className="border-b border-primario pb-3 text-2xl font-semibold text-primario">{titulo}</h2>

            <ul className="space-y-4">
                {platos.map(plato => (
                    <li key={plato.id}>

                        <p className="text-lg">{plato.nombre}</p>
                        
                        {plato.alergenos.length > 0 && (
                            <p className="mt-1 text-xs text-texto">
                                Alérgenos: {plato.alergenos.map(alergeno => alergeno.nombre).join(", ")}
                            </p>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default SeccionMenu