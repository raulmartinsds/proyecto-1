interface PropsBoton {
    texto: string
    onClick?: () => void
    tipo?: 'button' | 'submit' | 'reset'
    deshabilitado?: boolean
}

function Boton({ texto, onClick, tipo = 'button', deshabilitado = false }: PropsBoton) {
    return (
        <button type={tipo} onClick={onClick} disabled={deshabilitado}>
            {texto}
        </button>
    )
}

export default Boton