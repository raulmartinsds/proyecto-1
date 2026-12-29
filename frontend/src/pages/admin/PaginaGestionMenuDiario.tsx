import { useEffect, useState, useRef } from "react"
import type { SubmitEvent, ChangeEvent } from "react"
import type { MenuDiario, PlatoMenu } from "../../types/menuDiario"
import type { Alergeno } from "../../types/carta"
import { menuDiarioMock, menusDiariosMock, traduccionesPlatosEn } from "../../mocks/menuDiario"
import { alergenosMock } from "../../mocks/carta"

type VistaMenu = "hoy" | "historial"
type MetodoCreacion = "manual" | "imagen" | "ia"

type PlatoRecordado = Pick<PlatoMenu,"nombre" | "nombreEn" | "tipo">

const clavePlatosRecordados = "rincon.platosRecordados.v1"

function normalizarNombre(nombre: string){
    return nombre.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
}

function combinarPlatosRecordados(platos: PlatoRecordado[]){
    const resultado: PlatoRecordado[] = []

    for(const plato of platos){
        if(!plato.nombre.trim()) continue

        const indice = resultado.findIndex(elemento=>
            elemento.tipo === plato.tipo &&
            normalizarNombre(elemento.nombre) === normalizarNombre(plato.nombre)
        )

        const recordado: PlatoRecordado = {
            nombre: plato.nombre.trim(),
            nombreEn: plato.nombreEn?.trim() || "",
            tipo: plato.tipo
        }

        if(indice === -1){
            resultado.push(recordado)
        }else{
            resultado[indice] = recordado
        }
    }

    return resultado
}

function PaginaGestionMenuDiario(){

    const [vista,setVista]=useState<VistaMenu>("hoy")
    const [metodoCreacion,setMetodoCreacion]=useState<MetodoCreacion | null>(null)

    const [menus,setMenus]=useState<MenuDiario[]>(()=>{

        return menusDiariosMock.map(menu=>({

            ...menu,

            platos: menu.platos.map(plato=>{

                const traduccion = traduccionesPlatosEn.find(
                    traduccion=> traduccion.platoId === plato.id
                )

                return {
                    ...plato,
                    nombreEn: plato.nombreEn ?? traduccion?.nombre ?? ""
                }
            })
        }))
    })

    const [platosRecordados,setPlatosRecordados]=useState<PlatoRecordado[]>(()=>{
        const iniciales = menus.flatMap(menu=> menu.platos)

        try{
            const guardados = localStorage.getItem(clavePlatosRecordados)
            const anteriores: PlatoRecordado[] = guardados ? JSON.parse(guardados) : []
            return combinarPlatosRecordados([...iniciales,...anteriores])
        }catch{
            return combinarPlatosRecordados(iniciales)
        }
    })

    const [platoBuscandoId,setPlatoBuscandoId]=useState<string | null>(null)

    useEffect(()=>{
        try{
            localStorage.setItem(clavePlatosRecordados,JSON.stringify(platosRecordados))
        }catch{
            // Si el almacenamiento no esta disponible, se conserva el estado en memoria.
        }
    },[platosRecordados])

    const [precio,setPrecio]=useState("")
    const [platos,setPlatos]=useState<PlatoMenu[]>([])
    const [imagen,setImagen]=useState<string | null>(null)
    const [cargandoImagen,setCargandoImagen]=useState(false)
    const [extraccionSimulada,setExtraccionSimulada]=useState(false)

    const [error,setError]=useState("")
    const [mensaje,setMensaje]=useState("")

    const referenciaError = useRef<HTMLParagraphElement>(null)
    const [intentoError, setIntentoError] = useState(0)

    function mostrarError(mensaje: string){
        setError(mensaje)
        setIntentoError(anterior => anterior + 1)
    }

    useEffect(()=>{
        if(error){
            referenciaError.current?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            })
        }
    },[error, intentoError])

    const ahora = new Date()

    const anyo = ahora.getFullYear()
    const mes = String(ahora.getMonth()+1).padStart(2,"0")
    const dia = String(ahora.getDate()).padStart(2,"0")

    const fechaHoy = `${anyo}-${mes}-${dia}`

    const fechaFormateada = ahora.toLocaleDateString("es-ES",{
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    })

    const menuHoy = menus.find(
        menu=> menu.fecha === fechaHoy
    )

    const fechaLimite = new Date(ahora)
    fechaLimite.setDate(fechaLimite.getDate()-10)

    const fechaLimiteFormateada = `${fechaLimite.getFullYear()}-${String(fechaLimite.getMonth()+1).padStart(2,"0")}-${String(fechaLimite.getDate()).padStart(2,"0")}`

    const historial = menus.filter(menu=>
        menu.fecha < fechaHoy &&
        menu.fecha >= fechaLimiteFormateada
    ).sort((a,b)=> b.fecha.localeCompare(a.fecha))

    const metodos = [
        {
            id: "manual",
            titulo: "Crear manualmente",
            descripcion: "Introduce los platos y el precio mediante un formulario."
        },
        {
            id: "imagen",
            titulo: "Subir fotografía",
            descripcion: "Sube directamente una fotografía del menú."
        },
        {
            id: "ia",
            titulo: "Escanear menú con IA",
            descripcion: "Extrae el contenido de una fotografía y revisa los datos."
        }
    ] as const

    const tiposPlato = [
        { tipo: "primero", titulo: "Primeros platos" },
        { tipo: "segundo", titulo: "Segundos platos" },
        { tipo: "postre", titulo: "Postres" }
    ] as const

    function agregarPlato(tipo: PlatoMenu["tipo"]){

        const nuevoPlato: PlatoMenu = {
            id: crypto.randomUUID(),
            nombre: "",
            nombreEn: "",
            tipo,
            disponible: true,
            alergenos: []
        }

        setPlatos(platosAnteriores=> [...platosAnteriores,nuevoPlato])
    }

    function actualizarPlato(id: string,campo: "nombre" | "nombreEn",valor: string){

        setPlatos(platosAnteriores=>
            platosAnteriores.map(plato=>
                plato.id === id
                    ? {...plato,[campo]: valor}
                    : plato
            )
        )
    }

    function obtenerSugerencias(plato: PlatoMenu){
        const texto = normalizarNombre(plato.nombre)

        if(texto.length < 2) return []

        return platosRecordados.filter(recordado=>
            recordado.tipo === plato.tipo &&
            normalizarNombre(recordado.nombre).includes(texto)
        ).slice(0,5)
    }

    function seleccionarSugerencia(id: string,recordado: PlatoRecordado){
        setPlatos(platosAnteriores=>
            platosAnteriores.map(plato=>
                plato.id === id
                    ? {
                        ...plato,
                        nombre: recordado.nombre,
                        nombreEn: recordado.nombreEn ?? "",
                        alergenos: normalizarNombre(plato.nombre) === normalizarNombre(recordado.nombre)
                            ? plato.alergenos
                            : []
                    }
                    : plato
            )
        )
        setPlatoBuscandoId(null)
    }

    function eliminarPlato(id: string){

        setPlatos(platosAnteriores=>
            platosAnteriores.filter(plato=> plato.id !== id)
        )
    }

    function seleccionarAlergeno(platoId: string,alergeno: Alergeno){

        setPlatos(platosAnteriores=>
            platosAnteriores.map(plato=>{

                if(plato.id !== platoId){
                    return plato
                }

                const existe = plato.alergenos.some(
                    elemento=> elemento.id === alergeno.id
                )

                return {
                    ...plato,
                    alergenos: existe
                        ? plato.alergenos.filter(elemento=> elemento.id !== alergeno.id)
                        : [...plato.alergenos,alergeno]
                }
            })
        )
    }

    function abrirFormularioManual(){

        setPrecio(menuHoy && menuHoy.precio > 0 ? String(menuHoy.precio) : "")
        setPlatos(menuHoy?.platos ?? [])
        setImagen(null)
        setExtraccionSimulada(false)
        setError("")
        setMensaje("")
        setMetodoCreacion("manual")
    }

    function abrirFormularioImagen(){

        setImagen(menuHoy?.imagen ?? null)
        setPrecio(menuHoy && menuHoy.precio > 0 ? String(menuHoy.precio) : "")
        setExtraccionSimulada(false)
        setError("")
        setMensaje("")
        setMetodoCreacion("imagen")
    }

    function abrirFormularioIA(){

        setImagen(null)
        setPrecio("")
        setPlatos([])
        setExtraccionSimulada(false)
        setError("")
        setMensaje("")
        setMetodoCreacion("ia")
    }

    function cancelarFormulario(){

        setPrecio("")
        setPlatos([])
        setImagen(null)
        setExtraccionSimulada(false)
        setError("")
        setMetodoCreacion(null)
    }

    function seleccionarImagen(e: ChangeEvent<HTMLInputElement>){

        const archivo = e.target.files?.[0]

        if(!archivo){
            return
        }

        setError("")

        const formatosPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ]

        if(!formatosPermitidos.includes(archivo.type)){
            mostrarError("Selecciona una imagen JPG, PNG o WebP.")
            return
        }

        if(archivo.size > 5 * 1024 * 1024){
            mostrarError("La imagen no puede superar los 5 MB.")
            return
        }

        const lector = new FileReader()

        setCargandoImagen(true)

        lector.onload = ()=>{

            if(typeof lector.result === "string"){
                setImagen(lector.result)
            }

            setCargandoImagen(false)
        }

        lector.onerror = ()=>{
            mostrarError("No se ha podido leer la imagen.")
            setCargandoImagen(false)
        }

        lector.readAsDataURL(archivo)
    }

    function simularExtraccion(e: SubmitEvent<HTMLFormElement>){

        e.preventDefault()

        setError("")
        setMensaje("")

        if(cargandoImagen){
            return
        }

        if(!imagen){
            mostrarError("Selecciona una fotografía para continuar.")
            return
        }

        const platosExtraidos = menuDiarioMock.platos.map(plato=>({

            ...plato,

            nombreEn: "",

            alergenos: []
        }))

        setPrecio(String(menuDiarioMock.precio))
        setPlatos(platosExtraidos)
        setImagen(null)
        setExtraccionSimulada(true)
        setMetodoCreacion("manual")

        setMensaje("Datos de ejemplo cargados. La imagen todavía no se analiza mediante IA.")
    }

    function guardarBorrador(e: SubmitEvent<HTMLFormElement>){

        e.preventDefault()

        setError("")
        setMensaje("")

        if(precio.trim() !== "" && (!Number.isFinite(Number(precio)) || Number(precio)<=0)){
            mostrarError("Introduce un precio válido.")
            return
        }

        const platosValidos = platos
            .filter(plato=> plato.nombre.trim() !== "")
            .map(plato=>({
                ...plato,
                nombre: plato.nombre.trim(),
                nombreEn: plato.nombreEn?.trim() ?? ""
            }))

        const nuevoMenu: MenuDiario = {
            id: menuHoy?.id ?? String(Date.now()),
            fecha: fechaHoy,
            precio: precio.trim() === "" ? 0 : Number(precio),
            publicado: false,
            platos: platosValidos,
            imagen: null
        }

        setMenus(menusAnteriores=>{

            if(menuHoy){
                return menusAnteriores.map(menu=>
                    menu.id === menuHoy.id
                        ? nuevoMenu
                        : menu
                )
            }

            return [...menusAnteriores,nuevoMenu]
        })

        setPlatosRecordados(anteriores=>
            combinarPlatosRecordados([...anteriores,...platosValidos])
        )
        setPlatoBuscandoId(null)
        setMensaje("Borrador guardado correctamente.")
        cancelarFormulario()
    }

    function guardarBorradorImagen(e: SubmitEvent<HTMLFormElement>){

        e.preventDefault()

        setError("")
        setMensaje("")

        if(cargandoImagen){
            return
        }

        if(!imagen){
            mostrarError("Selecciona una fotografía del menú.")
            return
        }

        if(precio.trim() !== "" && (!Number.isFinite(Number(precio)) || Number(precio)<=0)){
            mostrarError("Introduce un precio válido.")
            return
        }

        const nuevoMenu: MenuDiario = {
            id: menuHoy?.id ?? String(Date.now()),
            fecha: fechaHoy,
            precio: precio.trim() === "" ? 0 : Number(precio),
            publicado: false,
            platos: [],
            imagen
        }

        setMenus(menusAnteriores=>{

            if(menuHoy){
                return menusAnteriores.map(menu=>
                    menu.id === menuHoy.id
                        ? nuevoMenu
                        : menu
                )
            }

            return [...menusAnteriores,nuevoMenu]
        })

        setMensaje("Fotografía guardada como borrador.")
        cancelarFormulario()
    }

    function editarMenu(){

        if(menuHoy?.imagen){
            abrirFormularioImagen()
        }else{
            abrirFormularioManual()
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    function publicarMenu(){

        setError("")
        setMensaje("")

        if(!menuHoy){
            return
        }

        if(!menuHoy.imagen){

            if(!Number.isFinite(menuHoy.precio) || menuHoy.precio <= 0){
                mostrarError("El menú debe tener un precio válido antes de publicarse.")
                return
            }

            const tienePrimeros = menuHoy.platos.some(
                plato=> plato.tipo === "primero" && plato.disponible
            )

            const tieneSegundos = menuHoy.platos.some(
                plato=> plato.tipo === "segundo" && plato.disponible
            )

            if(!tienePrimeros || !tieneSegundos){
                mostrarError("El menú debe tener al menos un primer plato y un segundo plato.")
                return
            }
        }

        const confirmar = window.confirm(
            "¿Has revisado el contenido, los precios y los alérgenos del menú?"
        )

        if(!confirmar){
            return
        }

        setMenus(menusAnteriores=>
            menusAnteriores.map(menu=>
                menu.id === menuHoy.id
                    ? {...menu,publicado: true}
                    : menu
            )
        )

        setMensaje("Menú marcado como publicado correctamente.")
    }

    function retirarPublicacion(){

        if(!menuHoy){
            return
        }

        const confirmar = window.confirm("¿Quieres retirar la publicación del menú de hoy?")

        if(!confirmar){
            return
        }

        setMenus(menusAnteriores=>
            menusAnteriores.map(menu=>
                menu.id === menuHoy.id
                    ? {...menu,publicado: false}
                    : menu
            )
        )

        setError("")
        setMensaje("El menú ha vuelto al estado de borrador.")
    }

    function eliminarBorrador(){

        if(!menuHoy || menuHoy.publicado){
            return
        }

        const confirmar = window.confirm("¿Estás seguro de que quieres eliminar el borrador del menú?")

        if(!confirmar){
            return
        }

        setMenus(menusAnteriores=>
            menusAnteriores.filter(menu=> menu.id !== menuHoy.id)
        )

        cancelarFormulario()
        setMensaje("Borrador eliminado correctamente.")
    }

    return (
        <div className="mx-auto max-w-4xl space-y-8">

            <header className="flex flex-wrap items-center justify-between gap-4">

                <div className="space-y-2">

                    <h1 className="font-titulos text-3xl font-medium text-primario">
                        {vista === "hoy" ? "Menú del día" : "Historial de menús"}
                    </h1>

                    {vista === "hoy" && (
                        <p className="capitalize text-sm text-texto/70">
                            {fechaFormateada}
                        </p>
                    )}

                </div>

                <button
                    type="button"
                    disabled={cargandoImagen}
                    onClick={()=> {
                        setVista(vista === "hoy" ? "historial" : "hoy")
                        cancelarFormulario()
                        setMensaje("")
                    }}
                    className="rounded-md border border-borde px-4 py-2 text-sm text-primario hover:bg-superficie disabled:opacity-50"
                >
                    {vista === "hoy" ? "Ver historial" : "Volver al menú de hoy"}
                </button>

            </header>

            {mensaje && (
                <p role="status" className="rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                    {mensaje}
                </p>
            )}

            {error && (
                <p ref={referenciaError} role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </p>
            )}

            {vista === "hoy" && (

                <>

                    <section className="space-y-5 rounded-lg border border-borde bg-superficie p-6">

                        <div className="flex flex-wrap items-center justify-between gap-4">

                            <h2 className="font-titulos text-2xl font-medium text-primario">
                                Hoy
                            </h2>

                            {!menuHoy && (
                                <span className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-800">
                                    Sin crear
                                </span>
                            )}

                            {menuHoy && (
                                <span className={`rounded-full px-3 py-1 text-sm ${
                                    menuHoy.publicado
                                        ? "bg-green-100 text-green-800"
                                        : "bg-gray-200 text-gray-700"
                                }`}>
                                    {menuHoy.publicado ? "Publicado" : "Borrador"}
                                </span>
                            )}

                        </div>

                        {!menuHoy ? (

                            <p className="text-sm text-texto/70">
                                Todavía no has creado el menú de hoy.
                            </p>

                        ) : (

                            <div className="space-y-6">

                                {menuHoy.precio > 0 && (
                                    <p className="text-2xl font-semibold text-primario">
                                        {menuHoy.precio.toFixed(2)} €
                                    </p>
                                )}

                                {menuHoy.precio === 0 && !menuHoy.imagen && (
                                    <p className="text-sm text-texto/70">
                                        Precio pendiente
                                    </p>
                                )}

                                {menuHoy.imagen ? (

                                    <div className="flex justify-center rounded-lg border border-borde bg-white p-3">

                                        <img
                                            src={menuHoy.imagen}
                                            alt="Fotografía del menú de hoy"
                                            className="max-h-[600px] w-full object-contain"
                                        />

                                    </div>

                                ) : (

                                    tiposPlato.map(seccion=>(

                                        <div key={seccion.tipo} className="space-y-4 border-t border-borde pt-4">

                                            <h3 className="font-titulos text-lg font-medium text-primario">
                                                {seccion.titulo}
                                            </h3>

                                            {menuHoy.platos.filter(plato=> plato.tipo === seccion.tipo).map(plato=>(
                                                <div key={plato.id} className="space-y-1">

                                                    <p className="font-medium">
                                                        {plato.nombre}
                                                    </p>

                                                    {plato.nombreEn && (
                                                        <p className="text-xs text-texto/60">
                                                            {plato.nombreEn}
                                                        </p>
                                                    )}

                                                    {plato.alergenos.length > 0 && (
                                                        <p className="text-xs text-texto/70">
                                                            Alérgenos: {plato.alergenos.map(alergeno=> alergeno.nombre).join(", ")}
                                                        </p>
                                                    )}

                                                </div>
                                            ))}

                                            {!menuHoy.platos.some(plato=> plato.tipo === seccion.tipo) && (
                                                <p className="text-sm text-texto/60">
                                                    Sin platos
                                                </p>
                                            )}

                                        </div>

                                    ))

                                )}

                                {metodoCreacion === null && (

                                    <div className="flex flex-wrap gap-3 border-t border-borde pt-5">

                                        {!menuHoy.publicado ? (

                                            <>

                                                <button
                                                    type="button"
                                                    onClick={publicarMenu}
                                                    className="rounded-md bg-primario px-5 py-3 font-medium text-white hover:bg-primario/90"
                                                >
                                                    Publicar menú
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={editarMenu}
                                                    className="rounded-md border border-primario px-5 py-3 font-medium text-primario hover:bg-white"
                                                >
                                                    Editar menú
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={eliminarBorrador}
                                                    className="rounded-md border border-red-200 px-5 py-3 text-sm text-red-700 hover:bg-red-50"
                                                >
                                                    Eliminar borrador
                                                </button>

                                            </>

                                        ) : (

                                            <button
                                                type="button"
                                                onClick={retirarPublicacion}
                                                className="rounded-md border border-primario px-5 py-3 font-medium text-primario hover:bg-white"
                                            >
                                                Retirar publicación
                                            </button>

                                        )}

                                    </div>

                                )}

                            </div>

                        )}

                    </section>

                    {!menuHoy && metodoCreacion === null && (

                        <section className="space-y-4">

                            <h2 className="font-titulos text-xl font-medium text-primario">
                                ¿Cómo quieres crear el menú?
                            </h2>

                            {metodos.map(metodo=>(
                                <button
                                    key={metodo.id}
                                    type="button"
                                    onClick={()=> {
                                        if(metodo.id === "manual"){
                                            abrirFormularioManual()
                                        }else if(metodo.id === "imagen"){
                                            abrirFormularioImagen()
                                        }else{
                                            abrirFormularioIA()
                                        }
                                    }}
                                    className="flex w-full items-center justify-between gap-4 rounded-lg border border-borde p-5 text-left transition-colors hover:border-primario hover:bg-superficie"
                                >

                                    <div className="space-y-2">

                                        <h3 className="font-medium text-primario">
                                            {metodo.titulo}
                                        </h3>

                                        <p className="text-sm text-texto/70">
                                            {metodo.descripcion}
                                        </p>

                                    </div>

                                    <span className="text-xl text-acento">
                                        →
                                    </span>

                                </button>
                            ))}

                        </section>

                    )}

                    {metodoCreacion === "manual" && (

                        <form
                            onSubmit={guardarBorrador}
                            noValidate
                            className="space-y-8 rounded-lg border border-borde bg-superficie p-5 md:p-8"
                        >

                            <h2 className="font-titulos text-2xl font-medium text-primario">
                                {extraccionSimulada
                                    ? "Revisar datos de ejemplo"
                                    : menuHoy ? "Editar menú" : "Crear menú"}
                            </h2>

                            {extraccionSimulada && (
                                <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                                    Estos datos son simulados y no proceden de la fotografía. Revisa los platos, las traducciones y los alérgenos.
                                </p>
                            )}

                            <div className="space-y-2">

                                <label htmlFor="precio" className="block text-sm font-medium">
                                    Precio del menú (€)
                                </label>

                                <input
                                    id="precio"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={precio}
                                    onChange={(e)=> setPrecio(e.target.value)}
                                    placeholder="16.90"
                                    className="w-full rounded-md border border-borde bg-white px-4 py-3 md:max-w-xs"
                                />

                            </div>

                            {tiposPlato.map(seccion=>(

                                <section
                                    key={seccion.tipo}
                                    className="space-y-4 border-t border-borde pt-6"
                                >

                                    <h3 className="font-titulos text-xl font-medium text-primario">
                                        {seccion.titulo}
                                    </h3>

                                    {platos.filter(plato=> plato.tipo === seccion.tipo).map(plato=>(

                                        <article
                                            key={plato.id}
                                            className="space-y-4 rounded-lg border border-borde bg-white p-4"
                                        >

                                            <div className="flex items-center gap-3">

                                                <input
                                                    type="text"
                                                    value={plato.nombre}
                                                    onFocus={()=> setPlatoBuscandoId(plato.id)}
                                                    onChange={(e)=>{
                                                        actualizarPlato(plato.id,"nombre",e.target.value)
                                                        setPlatoBuscandoId(plato.id)
                                                    }}
                                                    placeholder="Nombre del plato"
                                                    aria-label={"Nombre del plato: "+seccion.titulo}
                                                    className="min-w-0 flex-1 rounded-md border border-borde px-4 py-3"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={()=> eliminarPlato(plato.id)}
                                                    className="rounded-md border border-red-200 px-3 py-3 text-sm text-red-700 hover:bg-red-50"
                                                >
                                                    Eliminar
                                                </button>

                                            </div>

                                            {platoBuscandoId === plato.id && obtenerSugerencias(plato).length > 0 && (
                                                <div className="overflow-hidden rounded-md border border-borde bg-superficie">
                                                    <p className="px-3 py-2 text-xs font-medium text-texto/70">
                                                        Platos anteriores
                                                    </p>
                                                    <ul>
                                                        {obtenerSugerencias(plato).map(recordado=>(
                                                            <li key={normalizarNombre(recordado.nombre)}>
                                                                <button
                                                                    type="button"
                                                                    onClick={()=> seleccionarSugerencia(plato.id,recordado)}
                                                                    className="block w-full border-t border-borde px-3 py-3 text-left text-sm text-primario hover:bg-borde/50"
                                                                >
                                                                    {recordado.nombre}
                                                                </button>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <button
                                                        type="button"
                                                        onClick={()=> setPlatoBuscandoId(null)}
                                                        className="w-full border-t border-borde px-3 py-2 text-left text-xs text-texto/70"
                                                    >
                                                        Cerrar sugerencias
                                                    </button>
                                                </div>
                                            )}

                                            <details className="border-t border-borde pt-3">

                                                <summary className="cursor-pointer text-sm font-medium text-primario">
                                                    Traducción y alérgenos
                                                </summary>

                                                <div className="mt-4 space-y-5">

                                                    <div className="space-y-2">

                                                        <label
                                                            htmlFor={`nombreEn-${plato.id}`}
                                                            className="block text-sm font-medium"
                                                        >
                                                            Nombre en inglés (opcional)
                                                        </label>

                                                        <input
                                                            id={`nombreEn-${plato.id}`}
                                                            type="text"
                                                            value={plato.nombreEn ?? ""}
                                                            onChange={(e)=> actualizarPlato(plato.id,"nombreEn",e.target.value)}
                                                            className="w-full rounded-md border border-borde px-4 py-3"
                                                        />

                                                    </div>

                                                    <fieldset className="space-y-4">

                                                        <legend className="text-sm font-medium">
                                                            Alérgenos
                                                        </legend>

                                                        <div className="grid gap-3 sm:grid-cols-2">

                                                            {alergenosMock.map(alergeno=>(
                                                                <label
                                                                    key={alergeno.id}
                                                                    className="flex cursor-pointer items-center gap-3 rounded-md border border-borde p-3 text-sm"
                                                                >

                                                                    <input
                                                                        type="checkbox"
                                                                        checked={plato.alergenos.some(
                                                                            elemento=> elemento.id === alergeno.id
                                                                        )}
                                                                        onChange={()=> seleccionarAlergeno(plato.id,alergeno)}
                                                                        className="h-4 w-4 accent-primario"
                                                                    />

                                                                    {alergeno.nombre}

                                                                </label>
                                                            ))}

                                                        </div>

                                                    </fieldset>

                                                </div>

                                            </details>

                                        </article>

                                    ))}

                                    <button
                                        type="button"
                                        onClick={()=> agregarPlato(seccion.tipo)}
                                        className="rounded-md border border-primario px-4 py-2 text-sm text-primario hover:bg-white"
                                    >
                                        + Añadir plato
                                    </button>

                                </section>

                            ))}

                            <div className="flex flex-wrap gap-3 border-t border-borde pt-6">

                                <button
                                    type="submit"
                                    className="rounded-md bg-primario px-6 py-3 font-medium text-white hover:bg-primario/90"
                                >
                                    Guardar borrador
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

                    {(metodoCreacion === "imagen" || metodoCreacion === "ia") && (

                        <form
                            onSubmit={metodoCreacion === "imagen" ? guardarBorradorImagen : simularExtraccion}
                            noValidate
                            className="space-y-6 rounded-lg border border-borde bg-superficie p-5 md:p-8"
                        >

                            <h2 className="font-titulos text-2xl font-medium text-primario">
                                {metodoCreacion === "imagen"
                                    ? "Subir fotografía"
                                    : "Escanear menú con IA"}
                            </h2>

                            {metodoCreacion === "ia" && (
                                <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                                    La extracción mediante IA todavía está pendiente de integración. Puedes probar el formulario con datos simulados.
                                </p>
                            )}

                            <div className="space-y-3">

                                <label htmlFor="imagenMenu" className="block text-sm font-medium">
                                    Fotografía del menú
                                </label>

                                <input
                                    id="imagenMenu"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={seleccionarImagen}
                                    disabled={cargandoImagen}
                                    className="w-full rounded-md border border-borde bg-white px-4 py-4 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-primario file:px-4 file:py-2 file:text-white"
                                />

                                <p className="text-xs text-texto/70">
                                    Formatos JPG, PNG o WebP. Tamaño máximo: 5 MB.
                                </p>

                                {cargandoImagen && (
                                    <p role="status" className="text-sm text-texto/70">
                                        Cargando fotografía...
                                    </p>
                                )}

                            </div>

                            {imagen && (

                                <div className="space-y-4">

                                    <h3 className="font-medium text-primario">
                                        Vista previa
                                    </h3>

                                    <div className="flex justify-center rounded-lg border border-borde bg-white p-3">

                                        <img
                                            src={imagen}
                                            alt="Vista previa del menú del día"
                                            className="max-h-[600px] w-full object-contain"
                                        />

                                    </div>

                                    <button
                                        type="button"
                                        disabled={cargandoImagen}
                                        onClick={()=> {
                                            setImagen(null)
                                            const inputImagen = document.getElementById("imagenMenu") as HTMLInputElement | null

                                            if(inputImagen){
                                                inputImagen.value = ""
                                            }
                                        }}
                                        className="rounded-md border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                                    >
                                        Quitar fotografía
                                    </button>

                                </div>

                            )}

                            {metodoCreacion === "imagen" && (

                                <div className="space-y-2">

                                    <label htmlFor="precioImagen" className="block text-sm font-medium">
                                        Precio del menú (opcional)
                                    </label>

                                    <input
                                        id="precioImagen"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={precio}
                                        onChange={(e)=> setPrecio(e.target.value)}
                                        placeholder="16.90"
                                        className="w-full rounded-md border border-borde bg-white px-4 py-3 md:max-w-xs"
                                    />

                                    <p className="text-xs text-texto/70">
                                        Puedes dejarlo vacío si el precio aparece en la fotografía.
                                    </p>

                                </div>

                            )}

                            <div className="flex flex-wrap gap-3">

                                <button
                                    type="submit"
                                    disabled={cargandoImagen}
                                    className="rounded-md bg-primario px-6 py-3 font-medium text-white hover:bg-primario/90 disabled:opacity-50"
                                >
                                    {metodoCreacion === "imagen"
                                        ? "Guardar borrador"
                                        : "Probar extracción simulada"}
                                </button>

                                <button
                                    type="button"
                                    disabled={cargandoImagen}
                                    onClick={cancelarFormulario}
                                    className="rounded-md border border-borde px-6 py-3 disabled:opacity-50"
                                >
                                    Cancelar
                                </button>

                            </div>

                        </form>

                    )}

                </>

            )}

            {vista === "historial" && (

                <section className="space-y-4">

                    <p className="text-sm text-texto/70">
                        Menús de los últimos diez días.
                    </p>

                    {historial.length === 0 && (
                        <p className="py-12 text-center text-texto/70">
                            No hay menús anteriores.
                        </p>
                    )}

                    {historial.map(menu=>(
                        <details
                            key={menu.id}
                            className="rounded-lg border border-borde p-5"
                        >

                            <summary className="cursor-pointer">

                                <span className="font-medium text-primario">
                                    {new Date(menu.fecha+"T00:00:00").toLocaleDateString("es-ES")}
                                </span>

                                {menu.precio > 0 && (
                                    <span className="ml-4 text-sm text-texto/70">
                                        {menu.precio.toFixed(2)} €
                                    </span>
                                )}

                            </summary>

                            <div className="mt-4 space-y-5 border-t border-borde pt-4">

                                <p className="text-sm text-texto/70">
                                    {menu.publicado ? "Publicado" : "Borrador"}
                                </p>

                                {menu.imagen ? (

                                    <img
                                        src={menu.imagen}
                                        alt={"Menú del "+menu.fecha}
                                        loading="lazy"
                                        className="max-h-[500px] w-full object-contain"
                                    />

                                ) : (

                                    tiposPlato.map(seccion=>(
                                        <div key={seccion.tipo} className="space-y-2">

                                            <h3 className="font-medium text-primario">
                                                {seccion.titulo}
                                            </h3>

                                            {menu.platos.filter(plato=> plato.tipo === seccion.tipo).map(plato=>(
                                                <p key={plato.id} className="text-sm">
                                                    {plato.nombre}
                                                </p>
                                            ))}

                                        </div>
                                    ))

                                )}

                            </div>

                        </details>
                    ))}

                </section>

            )}

        </div>
    )
}

export default PaginaGestionMenuDiario