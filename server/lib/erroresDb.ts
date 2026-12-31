export function obtenerCodigoErrorDb(
    error: unknown
): string | undefined {

    if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        typeof error.code === "string"
    ) {
        return error.code
    }

    return undefined
}

export function obtenerMensajeErrorDb(error: unknown): string {

    const codigo = obtenerCodigoErrorDb(error)

    switch (codigo) {
        case "23505":
            return "Ya existe un registro con esos datos."

        case "23503":
            return "La operación incumple una relación entre registros."

        case "23514":
            return "Los datos no cumplen las restricciones establecidas."

        case "23502":
            return "Faltan datos obligatorios."

        case "22P02":
            return "El formato de los datos no es válido."

        default:
            return "Se ha producido un error de acceso a la base de datos."
    }
}