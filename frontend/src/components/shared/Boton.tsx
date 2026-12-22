interface PropsBoton {
    texto: string
    onClick?: () => void
    tipo?: 'button' | 'submit' | 'reset'
    deshabilitado?: boolean
}

function Boton({ texto, onClick, tipo = 'button', deshabilitado = false }: PropsBoton) {
    return (
        <button type={tipo} onClick={onClick} disabled={deshabilitado} 
        className="rounded-md bg-primario px-4 py-2 font-medium text-white transition-colors hover:bg-primario/90 disabled:cursor-not-allowed disabled:opacity-50">
            {texto}
        </button>
    )
}

export default Boton