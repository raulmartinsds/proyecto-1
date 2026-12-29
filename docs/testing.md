# Pruebas del frontend

## Objetivo

Comprobar el funcionamiento de la sección pública y del panel
de administración antes de comenzar la integración con el backend.

Las pruebas se realizan utilizando datos simulados.

## Tipos de pruebas

Durante esta fase se han realizado:

- Pruebas funcionales mediante el navegador.
- Pruebas de validación de formularios.
- Pruebas de navegación.
- Pruebas de diseño responsive.
- Revisión de la consola del navegador.
- Análisis estático del código mediante ESLint.
- Compilación de producción mediante Vite y TypeScript.

## Pruebas de la sección pública

| Prueba | Resultado |
|---|---|
| Navegación entre páginas | Correcto |
| Enlaces de las especialidades | Correcto |
| Navegación desde el pie de página | Correcto |
| Desplazamiento automático a categorías | Correcto |
| Página 404 | Correcto |
| Visualización de la carta | Correcto |
| Buscador de productos | Correcto |
| Filtrado por secciones | Correcto |
| Visualización de precios y tamaños | Correcto |
| Visualización de alérgenos simulados | Correcto |
| Visualización del menú diario | Correcto |
| Página de contacto | Correcto |

La página de contacto se ha comprobado en cuanto a su contenido
y enlaces. La representación interna de Google Maps no se ha
verificado exhaustivamente en todos los navegadores.

## Pruebas del sistema de idiomas

| Prueba | Resultado |
|---|---|
| Cambio de español a inglés | Correcto |
| Cambio de inglés a español | Correcto |
| Persistencia de la preferencia | Correcto |
| Traducción de la carta | Correcto |
| Traducción del menú diario | Correcto |
| Detección del idioma del navegador | Comprobado durante el desarrollo |
| Actualización del atributo lang | Correcto |

## Pruebas del panel de administración

### Inicio de sesión

| Prueba | Resultado |
|---|---|
| Usuario vacío | Correcto |
| Contraseña vacía | Correcto |
| Acceso simulado al panel | Correcto |

### Gestión de categorías

| Prueba | Resultado |
|---|---|
| Creación de categorías | Correcto |
| Edición de categorías | Correcto |
| Eliminación de categorías | Correcto |
| Validación de nombre obligatorio | Correcto |
| Prevención de nombres duplicados | Correcto |
| Protección de categorías con productos | Correcto |
| Mensajes de error y confirmación | Correcto |

### Gestión de productos

| Prueba | Resultado |
|---|---|
| Creación de productos | Correcto |
| Edición de productos | Correcto |
| Eliminación de productos | Correcto |
| Buscador de productos | Correcto |
| Filtrado por categorías | Correcto |
| Validación del nombre obligatorio | Correcto |
| Selección de alérgenos | Correcto |
| Modificación del precio | Correcto |
| Modificación de la disponibilidad | Correcto |

### Gestión del menú del día

| Prueba | Resultado |
|---|---|
| Creación manual del menú | Correcto |
| Adición de platos | Correcto |
| Guardado de borradores | Correcto |
| Edición de borradores | Correcto |
| Validación de menús incompletos | Correcto |
| Publicación simulada | Correcto |
| Retirada de publicación | Correcto |
| Eliminación de borradores | Correcto |
| Subida de fotografías válidas | Correcto |
| Vista previa de fotografías | Correcto |
| Extracción simulada mediante IA | Correcto |
| Autocompletado de platos | Correcto |
| Consulta del historial simulado | Correcto |
| Desplazamiento hacia los errores | Correcto |

## Pruebas responsive

Se han realizado comprobaciones desde dispositivos móviles
y mediante la simulación de diferentes resoluciones en el navegador.

| Resolución | Resultado |
|---|---|
| Escritorio | Correcto |
| Tablet de 768 px | Sin desbordamiento horizontal |
| Móvil de 390 px | Sin desbordamiento horizontal |

Se ha comprobado también la adaptación de los formularios
de administración en dispositivos móviles.

## Errores detectados y corregidos

### Error ortográfico

Se ha corregido un mensaje de validación del formulario
de gestión de categorías.

### Idioma del documento HTML

El atributo lang no se actualizaba al cambiar el idioma
de la aplicación.

Se ha implementado un efecto mediante useEffect en
IdiomaProvider.tsx para actualizar dicho atributo.

### Identificadores de platos

ESLint detectó un problema relacionado con la utilización
de Date.now() para generar identificadores de platos.

Se ha sustituido por crypto.randomUUID().

Tras realizar las correcciones se ha comprobado nuevamente
su funcionamiento.

## Revisión de la consola

No se han observado errores ni advertencias JavaScript
durante los recorridos funcionales realizados.

## Análisis estático y compilación

Se han ejecutado los siguientes comandos:

    npm run lint
    npm run build

Resultados:

- ESLint: sin errores ni advertencias.
- TypeScript: compilación correcta.
- Vite: compilación de producción correcta.
- 58 módulos transformados.

## Limitaciones actuales

El frontend funciona mediante datos simulados.

Por tanto:

- La autenticación todavía no verifica credenciales reales.
- Los cambios de administración no son persistentes.
- El panel de administración no está conectado a la sección pública.
- La publicación de menús es simulada.
- El historial contiene datos de ejemplo.
- La extracción mediante inteligencia artificial es simulada.
- Las fotografías todavía no se almacenan en un servidor.

Estas limitaciones se resolverán durante el desarrollo
y la integración del backend.

Las pruebas realizadas no constituyen una cobertura exhaustiva
de todas las combinaciones de tamaños, precios, archivos
inválidos o navegadores.

## Pruebas pendientes tras la integración

- Comunicación entre frontend y API REST.
- Persistencia de datos en PostgreSQL.
- Autenticación y autorización.
- Validaciones en el servidor.
- Publicación real del menú diario.
- Gestión persistente del historial.
- Almacenamiento de imágenes.
- Integración de inteligencia artificial.
- Pruebas de regresión de las funcionalidades existentes.

## Conclusión

Las funcionalidades principales del frontend han sido
verificadas utilizando datos simulados.

Los errores detectados durante esta revisión han sido corregidos
y la aplicación compila correctamente.

El proyecto está preparado para comenzar la fase de desarrollo
del backend y realizar posteriormente las pruebas de integración.