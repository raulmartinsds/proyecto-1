import { useState } from "react"
import type { SubmitEvent } from "react"
import { categoriasMock,productosMock, traduccionesCategoriasEn } from "../../mocks/carta"
import type { Categoria } from "../../types/carta"

interface CategoriaAdmin extends Categoria {
    nombreEn: string
}

function PaginaGestionCategorias(){

    const [categorias,setCategorias]=useState<CategoriaAdmin[]>(()=>{

        return categoriasMock.map(categoria=>{

            const traduccion = traduccionesCategoriasEn.find(
                traduccion => traduccion.categoriaId===categoria.id
            )

            return{...categoria, nombreEn:traduccion?.nombre ?? ""}
        })
    })

    const [mostrarFormulario, setMostrarFormulario]=useState<boolean>(false)

    const [nombre, setNombre]= useState("")
    const [descripcion, setDescripcion]=useState("")
    const [seccion, setSeccion] = useState<Categoria["seccion"]>("carta")

    const [error, setError]= useState("")
    const [mensaje, setMensaje]=useState("")

    const [categoriaEditandoId, setCategoriaEditandoId]=useState<string | null>(null)

    const [nombreEn, setNombreEn]=useState("")

    function guardarCategoria(e: SubmitEvent<HTMLFormElement>){
        e.preventDefault()

        if(nombre.trim()===""){
        setError("Intrdouce una categoría válida")
        return
        }

        const existeCategoria = categorias.some(categoria => 
            categoria.nombre.trim().toLowerCase() === nombre.trim().toLowerCase() && categoria.seccion === seccion && categoria.id !== categoriaEditandoId
        )

        if(existeCategoria){
            setError("Ya hay una categoría con ese nombre")
            return
        }


        if(categoriaEditandoId !==null){

            setCategorias(categoriasAnteriores=>
                categoriasAnteriores.map(categoria=>{
                    if(categoria.id ===categoriaEditandoId){
                        return {
                            ...categoria,
                            nombre: nombre.trim(),
                            descripcion: descripcion.trim() || null,
                            seccion,
                            nombreEn: nombreEn.trim()
                        }
                    }
                    return categoria 
                })
            )
            setMensaje("Categoria editada correctamente")
        } else{
            const nuevaCategoria: CategoriaAdmin = {
                id: String(Date.now()),
                nombre: nombre.trim(),
                descripcion: descripcion.trim() || null,
                seccion,
                nombreEn: nombreEn.trim()
            }

            setCategorias(categoriasAnteriores=>[...categoriasAnteriores,nuevaCategoria])

            setMensaje("Categoría creada correctamente")
        }

        setError("")
        setNombre("")
        setDescripcion("")
        setSeccion("carta")
        setCategoriaEditandoId(null)
        setMostrarFormulario(false)
        setNombreEn("")
    }
    function eliminarCategoria(id:string){

        setError("")
        setMensaje("")

        const tieneProductos = productosMock.some(producto=>
            producto.categoriaId===id
        )

        if(tieneProductos){
            setError("No puedes eliminar una categoría que contiene productos.")
            return
        }

        const confirmar = window.confirm("Estás seguro de que quieres eliminar esta categoría?")

        if(!confirmar){
            return
        }

        setCategorias(categoriasAnteriores=>
            categoriasAnteriores.filter(categoria=>
                categoria.id !==id
            )
        )

        if (categoriaEditandoId === id) {
            setCategoriaEditandoId(null)
            setMostrarFormulario(false)
        }

        setMensaje("Categoría eliminada con éxito")
    }

    function editarCategoria(categoria: CategoriaAdmin){
        setCategoriaEditandoId(categoria.id)
        setNombre(categoria.nombre)
        setNombreEn(categoria.nombreEn)
        setDescripcion(categoria.descripcion?? "")
        setSeccion(categoria.seccion)
        setError("")
        setMensaje("")
        setMostrarFormulario(true)

        window.scrollTo({
            top:0,
            behavior: "smooth"
        })
    }

    function abrirNuevaCategoria() {
        setCategoriaEditandoId(null)
        setNombre("")
        setNombreEn("")
        setDescripcion("")
        setSeccion("carta")
        setError("")
        setMensaje("")
        setMostrarFormulario(true)
    }

    return (
    <div className="mx-auto max-w-5xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">

            <h1 className="font-titulos text-3xl font-medium text-primario">
                Gestión de categorías
            </h1>

            <button type="button" className="rounded-md bg-primario px-5 py-3 font-medium text-white hover:bg-primario/90" onClick={abrirNuevaCategoria}>
                Nueva categoría
            </button>

        </header>

        {mensaje && (
            <p role="alert" className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">{mensaje}</p>
        )}

        {error && (
                <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>
            )}

        {mostrarFormulario && (

        <form className="space-y-5 rounded-lg border border-borde bg-superficie p-6" onSubmit={guardarCategoria}>

            <h2 className="font-titulos text-xl font-medium text-primario">{categoriaEditandoId ? "Editar categoría":"Nueva categoría"}</h2>

            <div className="space-y-2">
                <label htmlFor="nombre" className="block text-sm font-medium">
                    Nombre en español
                </label>

                <input id="nombre" type="text" className="w-full rounded-md border border-borde bg-white px-4 py-3" value={nombre} onChange={(e)=> setNombre(e.target.value)}/>
            </div>

            <div className="space-y-2">
                <label htmlFor="nombreEn" className="block text-sm font-medium">
                    Nombre en inglés (opcional)
                </label>
                <input
                    id="nombreEn"
                    type="text"
                    value={nombreEn}
                    onChange={(e) => setNombreEn(e.target.value)}
                    placeholder="Nombre traducido"
                    className="w-full rounded-md border border-borde bg-white px-4 py-3"/>
            </div>

            <div className="space-y-2">
                <label htmlFor="descripcion" className="block text-sm font-medium">
                    Descripción (opcional)
                </label>

                <textarea id="descripcion" rows={3} className="w-full rounded-md border border-borde bg-white px-4 py-3" value={descripcion} onChange={(e)=> setDescripcion(e.target.value)}/>
            </div>

            <div className="space-y-2">
                <label htmlFor="seccion" className="block text-sm font-medium">
                    Sección
                </label>

                <select id="seccion" value={seccion} onChange={(e)=> setSeccion(e.target.value as Categoria["seccion"])} className="w-full rounded-md border border-borde bg-white px-4 py-3">
                    <option value="carta">Carta</option>
                    <option value="desayunos">Desayunos</option>
                    <option value="vinos">Vinos</option>
                </select>
            </div>



            <div className="flex flex-wrap gap-3">
                <button
                    type="submit"
                    className="rounded-md bg-primario px-6 py-3 font-medium text-white"
                >
                    Guardar categoría
                </button>

                <button
                    type="button"
                    onClick={() => setMostrarFormulario(false)}
                    className="rounded-md border border-borde px-6 py-3"
                >
                    Cancelar
                </button>
            </div>

        </form>
)}

        <section className="space-y-4">
            {categorias.map(categoria=>(
                <article key={categoria.id} className="space-y-2 rounded-lg border border-borde p-5">
                    <h2 className="text-lg font-medium text-primario">
                        {categoria.nombre}
                    </h2>
                    {categoria.nombreEn && (
                        <p className="text-sm text-texto/60">
                            {categoria.nombreEn}
                        </p>
                        )}

                    <button type="button" onClick={() => eliminarCategoria(categoria.id)} className="rounded-md border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50">
                        Eliminar
                    </button>

                    <button type="button" onClick={() => editarCategoria(categoria)} className="rounded-md border border-primario px-4 py-2 text-sm text-primario hover:bg-superficie">
                        Editar
                    </button>

                    <p className="text-sm text-texto/70">
                        {categoria.seccion}
                    </p>
                </article>
            ))}
        </section>

    </div>
)
}

export default PaginaGestionCategorias