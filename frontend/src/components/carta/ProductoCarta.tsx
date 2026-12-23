import type { Producto } from "../../types/carta"
import { useIdioma } from "../../hooks/useIdioma"

interface PropsProductoCarta {
    producto: Producto
}

function ProductoCarta({ producto }: PropsProductoCarta) {
    const {textos}=useIdioma()

    return (
        <div className="border-b border-borde py-4">
            <h3 className="text-lg font-semibold">{producto.nombre}</h3>
            <p className="mt-2 text-sm text-texto">{producto.descripcion}</p>
            {producto.tamanos.length > 0 ? (
                <div>
                    {producto.tamanos.map((tamano) => (
                        <div key={tamano.id} className="mt-2">
                            <span className="font-medium">{tamano.nombre}</span>: {tamano.precio.toFixed(2)} €
                        </div>
                    ))}
                </div>
            ) : (
                <p>{producto.precio.toFixed(2)} €</p>
            )}
            {producto.alergenos.length > 0 && (
                <div className="mt-2">
                    <p className="text-xs">
                        {textos.alergenos}: {producto.alergenos.map((alergeno) => alergeno.nombre).join(", ")}
                    </p>
                </div>
            )}
        </div>
    )
            }

export default ProductoCarta