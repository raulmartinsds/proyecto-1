import { useState } from "react"
import type { SubmitEvent } from "react"
import { productosMock, categoriasMock, alergenosMock, traduccionesProductosEn } from "../../mocks/carta"
import type { Producto, Alergeno, TamanoProducto } from "../../types/carta"

interface ProductoAdmin extends Producto {
    nombreEn: string
    descripcionEn: string
}

interface TamanoFormulario {
    id: string
    nombre: string
    precio: string
    precioExtra: string
}

const tamanosDisponibles = productosMock
    .flatMap(producto=> producto.tamanos)
    .filter((tamano,index,array)=>
        array.findIndex(elemento=> elemento.id === tamano.id) === index
    )

function PaginaGestionProductos(){

    const [productos,setProductos]=useState<ProductoAdmin[]>(()=>{

        return productosMock.map(producto=>{

            const traduccion = traduccionesProductosEn.find(
                traduccion => traduccion.productoId === producto.id
            )

            return {
                ...producto,
                nombreEn: traduccion?.nombre ?? "",
                descripcionEn: traduccion?.descripcion ?? ""
            }
        })
    })

    const [busqueda,setBusqueda]=useState("")
    const [categoriaSeleccionada,setCategoriaSeleccionada]=useState("todas")

    const [mostrarFormulario,setMostrarFormulario]=useState(false)
    const [productoEditandoId,setProductoEditandoId]=useState<string | null>(null)

    const [nombre,setNombre]=useState("")
    const [nombreEn,setNombreEn]=useState("")
    const [descripcion,setDescripcion]=useState("")
    const [descripcionEn,setDescripcionEn]=useState("")
    const [categoriaId,setCategoriaId]=useState("")
    const [precio,setPrecio]=useState("")
    const [disponible,setDisponible]=useState(true)

    const [tieneTamanos,setTieneTamanos]=useState(false)
    const [tamanos,setTamanos]=useState<TamanoFormulario[]>([])
    const [alergenos,setAlergenos]=useState<Alergeno[]>([])

    const [error,setError]=useState("")
    const [mensaje,setMensaje]=useState("")

    function obtenerNombreCategoria(categoriaId: string){
        const categoria = categoriasMock.find(
            categoria=> categoria.id === categoriaId
        )

        return categoria?.nombre ?? "Sin categoría"
    }

    const productosFiltrados = productos.filter(producto=>
        producto.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()) &&
        (categoriaSeleccionada === "todas" || producto.categoriaId === categoriaSeleccionada)
    )

    function limpiarFormulario(){
        setNombre("")
        setNombreEn("")
        setDescripcion("")
        setDescripcionEn("")
        setCategoriaId("")
        setPrecio("")
        setDisponible(true)
        setTieneTamanos(false)
        setTamanos([])
        setAlergenos([])
        setProductoEditandoId(null)
        setError("")
    }

    function abrirNuevoProducto(){
        limpiarFormulario()
        setMensaje("")
        setMostrarFormulario(true)

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    function cancelarFormulario(){
        limpiarFormulario()
        setMostrarFormulario(false)
    }

    function editarProducto(producto: ProductoAdmin){
        setProductoEditandoId(producto.id)
        setNombre(producto.nombre)
        setNombreEn(producto.nombreEn)
        setDescripcion(producto.descripcion ?? "")
        setDescripcionEn(producto.descripcionEn)
        setCategoriaId(producto.categoriaId)
        setPrecio(String(producto.precio))
        setDisponible(producto.disponible)
        setAlergenos(producto.alergenos)
        setTieneTamanos(producto.tamanos.length > 0)

        setTamanos(producto.tamanos.map(tamano=>({
            ...tamano,
            precio: String(tamano.precio),
            precioExtra: String(tamano.precioExtra)
        })))

        setError("")
        setMensaje("")
        setMostrarFormulario(true)

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    function seleccionarAlergeno(alergeno: Alergeno){

        setAlergenos(alergenosAnteriores=>{

            const existe = alergenosAnteriores.some(
                elemento=> elemento.id === alergeno.id
            )

            if(existe){
                return alergenosAnteriores.filter(
                    elemento=> elemento.id !== alergeno.id
                )
            }

            return [...alergenosAnteriores,alergeno]
        })
    }

    function seleccionarTamano(tamano: TamanoProducto){

        setTamanos(tamanosAnteriores=>{

            const existe = tamanosAnteriores.some(
                elemento=> elemento.id === tamano.id
            )

            if(existe){
                return tamanosAnteriores.filter(
                    elemento=> elemento.id !== tamano.id
                )
            }

            return [...tamanosAnteriores,{
                id: tamano.id,
                nombre: tamano.nombre,
                precio: "",
                precioExtra: "0"
            }]
        })
    }

    function actualizarTamano(id: string,campo: "precio" | "precioExtra",valor: string){

        setTamanos(tamanosAnteriores=>
            tamanosAnteriores.map(tamano=>
                tamano.id === id
                    ? {...tamano,[campo]: valor}
                    : tamano
            )
        )
    }

    function guardarProducto(e: SubmitEvent<HTMLFormElement>){
        e.preventDefault()

        setError("")
        setMensaje("")

        if(nombre.trim()===""){
            setError("Introduce un nombre válido.")
            return
        }

        if(!categoriasMock.some(categoria=> categoria.id === categoriaId)){
            setError("Selecciona una categoría.")
            return
        }

        const existeProducto = productos.some(producto=>
            producto.nombre.trim().toLowerCase() === nombre.trim().toLowerCase() &&
            producto.categoriaId === categoriaId &&
            producto.id !== productoEditandoId
        )

        if(existeProducto){
            setError("Ya existe un producto con ese nombre en esta categoría.")
            return
        }

        if(!tieneTamanos && (precio.trim()==="" || !Number.isFinite(Number(precio)) || Number(precio)<=0)){
            setError("Introduce un precio válido.")
            return
        }

        if(tieneTamanos && tamanos.length===0){
            setError("Selecciona al menos un tamaño.")
            return
        }

        if(tieneTamanos){

            const preciosIncorrectos = tamanos.some(tamano=>
                tamano.precio.trim()==="" ||
                !Number.isFinite(Number(tamano.precio)) ||
                Number(tamano.precio)<=0 ||
                !Number.isFinite(Number(tamano.precioExtra)) ||
                Number(tamano.precioExtra)<0
            )

            if(preciosIncorrectos){
                setError("Comprueba los precios de los tamaños y sus extras.")
                return
            }
        }

        const tamanosProducto: TamanoProducto[] = tieneTamanos
            ? tamanos.map(tamano=>({
                ...tamano,
                precio: Number(tamano.precio),
                precioExtra: Number(tamano.precioExtra)
            }))
            : []

        const precioProducto = tieneTamanos
            ? Math.min(...tamanosProducto.map(tamano=> tamano.precio))
            : Number(precio)

        const datosProducto = {
            nombre: nombre.trim(),
            nombreEn: nombreEn.trim(),
            descripcion: descripcion.trim() || null,
            descripcionEn: descripcionEn.trim(),
            categoriaId,
            precio: precioProducto,
            disponible,
            alergenos,
            tamanos: tamanosProducto
        }

        if(productoEditandoId !== null){

            setProductos(productosAnteriores=>
                productosAnteriores.map(producto=>
                    producto.id === productoEditandoId
                        ? {...producto,...datosProducto}
                        : producto
                )
            )

            setMensaje("Producto editado correctamente.")

        }else{

            const nuevoProducto: ProductoAdmin = {
                id: String(Date.now()),
                ...datosProducto,
                imagen: null
            }

            setProductos(productosAnteriores=>
                [...productosAnteriores,nuevoProducto]
            )

            setMensaje("Producto creado correctamente.")
        }

        limpiarFormulario()
        setMostrarFormulario(false)
    }

    function eliminarProducto(id: string){

        setError("")
        setMensaje("")

        const confirmar = window.confirm("¿Estás seguro de que quieres eliminar este producto?")

        if(!confirmar){
            return
        }

        setProductos(productosAnteriores=>
            productosAnteriores.filter(producto=> producto.id !== id)
        )

        if(productoEditandoId === id){
            limpiarFormulario()
            setMostrarFormulario(false)
        }

        setMensaje("Producto eliminado correctamente.")
    }

    function cambiarDisponibilidad(producto: ProductoAdmin){

        setProductos(productosAnteriores=>
            productosAnteriores.map(elemento=>
                elemento.id === producto.id
                    ? {...elemento,disponible: !elemento.disponible}
                    : elemento
            )
        )

        if(productoEditandoId === producto.id){
            setDisponible(!producto.disponible)
        }

        setError("")

        setMensaje(producto.disponible
            ? "Producto marcado como no disponible."
            : "Producto disponible de nuevo."
        )
    }

    return (
        <div className="mx-auto max-w-5xl space-y-8">

            <header className="flex flex-wrap items-center justify-between gap-4">

                <h1 className="font-titulos text-3xl font-medium text-primario">
                    Gestión de productos
                </h1>

                <button
                    type="button"
                    onClick={abrirNuevoProducto}
                    className="rounded-md bg-primario px-5 py-3 font-medium text-white hover:bg-primario/90"
                >
                    Nuevo producto
                </button>

            </header>

            {mensaje && (
                <p role="status" className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                    {mensaje}
                </p>
            )}

            {error && (
                <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </p>
            )}

            {mostrarFormulario && (

                <form
                    onSubmit={guardarProducto}
                    noValidate
                    className="space-y-8 rounded-lg border border-borde bg-superficie p-5 md:p-8"
                >

                    <h2 className="font-titulos text-2xl font-medium text-primario">
                        {productoEditandoId ? "Editar producto" : "Nuevo producto"}
                    </h2>

                    <section className="space-y-5">

                        <h3 className="font-medium text-primario">
                            Información general
                        </h3>

                        <div className="grid gap-4 md:grid-cols-2">

                            <div className="space-y-2">

                                <label htmlFor="nombre" className="block text-sm font-medium">
                                    Nombre en español
                                </label>

                                <input
                                    id="nombre"
                                    type="text"
                                    value={nombre}
                                    onChange={(e)=> setNombre(e.target.value)}
                                    className="w-full rounded-md border border-borde bg-white px-4 py-3"
                                />

                            </div>

                            <div className="space-y-2">

                                <label htmlFor="nombreEn" className="block text-sm font-medium">
                                    Nombre en inglés (opcional)
                                </label>

                                <input
                                    id="nombreEn"
                                    type="text"
                                    value={nombreEn}
                                    onChange={(e)=> setNombreEn(e.target.value)}
                                    className="w-full rounded-md border border-borde bg-white px-4 py-3"
                                />

                            </div>

                            <div className="space-y-2">

                                <label htmlFor="descripcion" className="block text-sm font-medium">
                                    Descripción (opcional)
                                </label>

                                <textarea
                                    id="descripcion"
                                    rows={3}
                                    value={descripcion}
                                    onChange={(e)=> setDescripcion(e.target.value)}
                                    className="w-full rounded-md border border-borde bg-white px-4 py-3"
                                />

                            </div>

                            <div className="space-y-2">

                                <label htmlFor="descripcionEn" className="block text-sm font-medium">
                                    Descripción en inglés (opcional)
                                </label>

                                <textarea
                                    id="descripcionEn"
                                    rows={3}
                                    value={descripcionEn}
                                    onChange={(e)=> setDescripcionEn(e.target.value)}
                                    className="w-full rounded-md border border-borde bg-white px-4 py-3"
                                />

                            </div>

                        </div>

                        <div className="space-y-2">

                            <label htmlFor="categoria" className="block text-sm font-medium">
                                Categoría
                            </label>

                            <select
                                id="categoria"
                                value={categoriaId}
                                onChange={(e)=> setCategoriaId(e.target.value)}
                                className="w-full rounded-md border border-borde bg-white px-4 py-3"
                            >

                                <option value="">Selecciona una categoría</option>

                                {categoriasMock.map(categoria=>(
                                    <option key={categoria.id} value={categoria.id}>
                                        {categoria.nombre}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </section>

                    <section className="space-y-5 border-t border-borde pt-6">

                        <h3 className="font-medium text-primario">
                            Precios y tamaños
                        </h3>

                        <div className="flex flex-wrap gap-6">

                            <label className="flex items-center gap-2 text-sm">

                                <input
                                    type="radio"
                                    name="tipoPrecio"
                                    checked={!tieneTamanos}
                                    onChange={()=> setTieneTamanos(false)}
                                    className="accent-primario"
                                />

                                Precio único

                            </label>

                            <label className="flex items-center gap-2 text-sm">

                                <input
                                    type="radio"
                                    name="tipoPrecio"
                                    checked={tieneTamanos}
                                    onChange={()=> setTieneTamanos(true)}
                                    className="accent-primario"
                                />

                                Diferentes tamaños

                            </label>

                        </div>

                        {!tieneTamanos ? (

                            <div className="space-y-2">

                                <label htmlFor="precio" className="block text-sm font-medium">
                                    Precio (€)
                                </label>

                                <input
                                    id="precio"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={precio}
                                    onChange={(e)=> setPrecio(e.target.value)}
                                    className="w-full rounded-md border border-borde bg-white px-4 py-3 md:max-w-xs"
                                />

                            </div>

                        ) : (

                            <div className="space-y-4">

                                <div className="flex flex-wrap gap-4">

                                    {tamanosDisponibles.map(tamano=>(
                                        <label key={tamano.id} className="flex items-center gap-2 rounded-md border border-borde bg-white px-4 py-3 text-sm">

                                            <input
                                                type="checkbox"
                                                checked={tamanos.some(elemento=> elemento.id === tamano.id)}
                                                onChange={()=> seleccionarTamano(tamano)}
                                                className="accent-primario"
                                            />

                                            {tamano.nombre}

                                        </label>
                                    ))}

                                </div>

                                {tamanos.map(tamano=>(
                                    <div key={tamano.id} className="grid items-center gap-4 rounded-md border border-borde bg-white p-4 md:grid-cols-3">

                                        <p className="font-medium text-primario">
                                            {tamano.nombre}
                                        </p>

                                        <div className="space-y-2">

                                            <label htmlFor={`precio-${tamano.id}`} className="block text-sm">
                                                Precio (€)
                                            </label>

                                            <input
                                                id={`precio-${tamano.id}`}
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                value={tamano.precio}
                                                onChange={(e)=> actualizarTamano(tamano.id,"precio",e.target.value)}
                                                className="w-full rounded-md border border-borde px-3 py-2"
                                            />

                                        </div>

                                        <div className="space-y-2">

                                            <label htmlFor={`extra-${tamano.id}`} className="block text-sm">
                                                Precio extra (€)
                                            </label>

                                            <input
                                                id={`extra-${tamano.id}`}
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                value={tamano.precioExtra}
                                                onChange={(e)=> actualizarTamano(tamano.id,"precioExtra",e.target.value)}
                                                className="w-full rounded-md border border-borde px-3 py-2"
                                            />

                                        </div>

                                    </div>
                                ))}

                            </div>

                        )}

                    </section>

                    <section className="space-y-5 border-t border-borde pt-6">

                        <h3 className="font-medium text-primario">
                            Alérgenos
                        </h3>

                        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">

                            {alergenosMock.map(alergeno=>(
                                <label
                                    key={alergeno.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-md border border-borde bg-white p-3 text-sm"
                                >

                                    <input
                                        type="checkbox"
                                        checked={alergenos.some(elemento=> elemento.id === alergeno.id)}
                                        onChange={()=> seleccionarAlergeno(alergeno)}
                                        className="h-4 w-4 accent-primario"
                                    />

                                    {alergeno.nombre}

                                </label>
                            ))}

                        </div>

                    </section>

                    <section className="border-t border-borde pt-6">

                        <label className="flex items-center gap-3 font-medium">

                            <input
                                type="checkbox"
                                checked={disponible}
                                onChange={(e)=> setDisponible(e.target.checked)}
                                className="h-5 w-5 accent-primario"
                            />

                            Producto disponible

                        </label>

                    </section>

                    <div className="flex flex-wrap gap-3">

                        <button
                            type="submit"
                            className="rounded-md bg-primario px-6 py-3 font-medium text-white hover:bg-primario/90"
                        >
                            Guardar producto
                        </button>

                        <button
                            type="button"
                            onClick={cancelarFormulario}
                            className="rounded-md border border-borde px-6 py-3"
                        >
                            Cancelar
                        </button>

                    </div>

                </form>

            )}

            <section className="grid gap-4 md:grid-cols-2">

                <input
                    type="search"
                    value={busqueda}
                    onChange={(e)=> setBusqueda(e.target.value)}
                    placeholder="Buscar producto..."
                    aria-label="Buscar producto"
                    className="w-full rounded-md border border-borde bg-superficie px-4 py-3 outline-none focus:border-primario"
                />

                <select
                    value={categoriaSeleccionada}
                    onChange={(e)=> setCategoriaSeleccionada(e.target.value)}
                    aria-label="Filtrar por categoría"
                    className="w-full rounded-md border border-borde bg-superficie px-4 py-3 outline-none focus:border-primario"
                >

                    <option value="todas">Todas las categorías</option>

                    {categoriasMock.map(categoria=>(
                        <option key={categoria.id} value={categoria.id}>
                            {categoria.nombre}
                        </option>
                    ))}

                </select>

            </section>

            <p className="text-sm text-texto/70">
                {productosFiltrados.length} de {productos.length} productos
            </p>

            {productosFiltrados.length === 0 && (
                <p role="status" className="py-12 text-center text-texto/70">
                    No se han encontrado productos.
                </p>
            )}

            <section className="space-y-4">

                {productosFiltrados.map(producto=>(
                    <article
                        key={producto.id}
                        className="space-y-4 rounded-lg border border-borde p-5"
                    >

                        <div className="flex flex-wrap items-start justify-between gap-4">

                            <div className="space-y-2">

                                <h2 className="text-lg font-medium text-primario">
                                    {producto.nombre}
                                </h2>

                                {producto.nombreEn && (
                                    <p className="text-sm text-texto/60">
                                        {producto.nombreEn}
                                    </p>
                                )}

                                <p className="text-sm text-texto/70">
                                    {obtenerNombreCategoria(producto.categoriaId)}
                                </p>

                                {producto.descripcion && (
                                    <p className="text-sm text-texto/70">
                                        {producto.descripcion}
                                    </p>
                                )}

                            </div>

                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                producto.disponible
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-700"
                            }`}>
                                {producto.disponible ? "Disponible" : "No disponible"}
                            </span>

                        </div>

                        {producto.tamanos.length > 0 ? (

                            <div className="flex flex-wrap gap-3">

                                {producto.tamanos.map(tamano=>(
                                    <div key={tamano.id} className="rounded-md border border-borde bg-superficie px-4 py-2">

                                        <p className="text-xs text-texto/70">
                                            {tamano.nombre}
                                        </p>

                                        <p className="font-semibold text-primario">
                                            {tamano.precio.toFixed(2)} €
                                        </p>

                                    </div>
                                ))}

                            </div>

                        ) : (

                            <p className="text-lg font-semibold text-primario">
                                {producto.precio.toFixed(2)} €
                            </p>

                        )}

                        {producto.alergenos.length > 0 && (
                            <p className="text-xs text-texto/70">
                                Alérgenos: {producto.alergenos.map(alergeno=> alergeno.nombre).join(", ")}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-3 border-t border-borde pt-4">

                            <button
                                type="button"
                                onClick={()=> editarProducto(producto)}
                                className="rounded-md border border-primario px-4 py-2 text-sm text-primario hover:bg-superficie"
                            >
                                Editar
                            </button>

                            <button
                                type="button"
                                onClick={()=> cambiarDisponibilidad(producto)}
                                className="rounded-md border border-borde px-4 py-2 text-sm hover:bg-superficie"
                            >
                                {producto.disponible ? "Ocultar" : "Mostrar"}
                            </button>

                            <button
                                type="button"
                                onClick={()=> eliminarProducto(producto.id)}
                                className="rounded-md border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                            >
                                Eliminar
                            </button>

                        </div>

                    </article>
                ))}

            </section>

        </div>
    )
}

export default PaginaGestionProductos