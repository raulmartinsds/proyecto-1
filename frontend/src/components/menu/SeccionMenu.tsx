import type { PlatoMenu } from "../../types/menuDiario"
import { useIdioma } from "../../hooks/useIdioma"

export interface PropsSeccionMenu {
    titulo: string
    platos: PlatoMenu[]
}

function SeccionMenu({ titulo, platos }: PropsSeccionMenu) {
    const { textos } = useIdioma()

    return (
        <section className="space-y-8 border-t border-borde pt-10">

            <h2 className="font-titulos text-2xl font-medium text-primario md:text-3xl">
                {titulo}
            </h2>

            <ul className="space-y-6">

                {platos.map(plato => (
                    <li key={plato.id} className="space-y-1">

                        <p className="text-lg font-medium text-texto">
                            {plato.nombre}
                        </p>

                        {plato.alergenos.length > 0 && (
                            <p className="text-xs leading-relaxed text-texto/70">
                                {textos.alergenos}:{" "}
                                {plato.alergenos
                                    .map(alergeno => alergeno.nombre)
                                    .join(", ")}
                            </p>
                        )}

                    </li>
                ))}

            </ul>

        </section>
    )
}

export default SeccionMenu