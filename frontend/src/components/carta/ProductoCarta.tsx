import type { Producto } from "../../types/carta"
import { useIdioma } from "../../hooks/useIdioma"

interface PropsProductoCarta {
    producto: Producto
}

function ProductoCarta({ producto }: PropsProductoCarta) {
    const { textos } = useIdioma()

    return (
        <article className="space-y-4 border-b border-borde py-5">

            <div className="flex items-start justify-between gap-6">

                <div className="space-y-1">

                    <h3 className="text-lg font-medium text-texto">
                        {producto.nombre}
                    </h3>

                    {producto.descripcion && (
                        <p className="text-sm leading-relaxed text-texto/70">
                            {producto.descripcion}
                        </p>
                    )}

                </div>

                {producto.tamanos.length === 0 && (
                    <p className="shrink-0 whitespace-nowrap font-semibold text-primario">
                        {producto.precio.toFixed(2)} €
                    </p>
                )}

            </div>

            {producto.tamanos.length > 0 && (
                <div className="flex flex-wrap divide-x divide-borde">

                    {producto.tamanos.map((tamano) => (
                        <div
                            key={tamano.id}
                            className="flex min-w-24 flex-1 flex-col items-center gap-1 px-2 py-2"
                        >

                            <span className="text-center text-sm text-texto/70">
                                {tamano.nombre}
                            </span>

                            <span className="font-semibold text-primario">
                                {tamano.precio.toFixed(2)} €
                            </span>

                        </div>
                    ))}

                </div>
            )}

            {producto.alergenos.length > 0 && (
                <p className="text-xs leading-relaxed text-texto/80">
                    {textos.alergenos}:{" "}
                    {producto.alergenos
                        .map(alergeno => alergeno.nombre)
                        .join(", ")}
                </p>
            )}

        </article>
    )
}

export default ProductoCarta