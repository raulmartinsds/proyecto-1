import { obtenerCategoriasMock, obtenerProductosMock} from "../../mocks/carta"
import ProductoCarta from "../../components/carta/ProductoCarta"
import { useState }  from "react"
import { useIdioma } from "../../hooks/useIdioma"

function PaginaCarta(){
    const {idioma,textos}=useIdioma()
    const categorias=obtenerCategoriasMock(idioma)
    const productos=obtenerProductosMock(idioma)

    const [seccionActiva, setSeccionActiva] = useState<"carta" | "vinos"| "desayunos">("carta")
    const [busqueda, setBusqueda] = useState<string>("")
    const productosFiltrados = productos.filter( producto => producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) && producto.disponible)

    return(
        <div className="mx-auto max-w-4xl space-y-8">
            <h1 className="text-center text-4xl font-semibold text-primario">{textos.nuestraCarta}</h1>

            <nav className="flex flex-wrap justify-center gap-6 py-4">
                <button onClick={() => setSeccionActiva("carta")}
                className={seccionActiva === "carta" ? "border-primario font-semibold text-primario border-b-2 pb-2" : "border-transparent"}>{textos.carta}</button>
                <button onClick={() => setSeccionActiva("desayunos")}
                className={seccionActiva === "desayunos" ? "border-primario font-semibold text-primario border-b-2 pb-2" : "border-transparent"}>{textos.desayunos}</button>
                <button onClick={() => setSeccionActiva("vinos")}
                className={seccionActiva === "vinos" ? "border-primario font-semibold text-primario border-b-2 pb-2" : "border-transparent"}>{textos.vinos}</button>
            </nav>

            
            <input type="text" placeholder={textos.buscarProducto} value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="w-full rounded-md border border-borde px-4 py-2 "/>
            

            {categorias.filter((categoria) => categoria.seccion === seccionActiva && productosFiltrados.some(producto=> producto.categoriaId === categoria.id) ).map((categoria) => (
                <section className="space-y-3" key={categoria.id}>
                    <h2 className="border-b border-primario pb-2 text-2xl font-semibold text-primario">{categoria.nombre}</h2>
                    {categoria.descripcion && <p className="text-sm text-texto">{categoria.descripcion}</p>}
                    {productosFiltrados.filter((producto) => producto.categoriaId === categoria.id).map((producto) => (
                            <ProductoCarta key={producto.id} producto={producto} />
                        ))}
                </section>
            ))}
        </div>
    )
}

export default PaginaCarta