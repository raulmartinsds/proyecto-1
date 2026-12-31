# Persistencia y seguridad de la base de datos

## Introducción

La aplicación utiliza PostgreSQL alojado en Neon como sistema
de almacenamiento persistente.

El backend se conecta a la base de datos mediante el driver
oficial @neondatabase/serverless y utiliza TypeScript para
implementar una capa de acceso a datos reutilizable.

## Configuración de la conexión

La conexión se centraliza en server/lib/db.ts.

La cadena de conexión se obtiene mediante la variable de
entorno DATABASE_URL utilizando dotenv.

El archivo .env contiene las credenciales de conexión y está
excluido del control de versiones mediante .gitignore.

El archivo .env.example indica las variables necesarias sin
exponer credenciales reales.

Durante el desarrollo se utiliza la rama development de Neon,
manteniendo separado el entorno de producción.

## Arquitectura de persistencia

La capa de acceso a datos se organiza mediante el patrón
Repository.

Los repositories encapsulan las consultas SQL y permiten
reutilizar las operaciones de acceso a PostgreSQL desde
diferentes partes del backend.

Actualmente existen los siguientes repositories:

| Archivo | Responsabilidad |
|---|---|
| categoriasRepository.ts | Gestión de categorías y traducciones |
| productosRepository.ts | Gestión de productos, precios, tamaños, alérgenos y disponibilidad |
| catalogosRepository.ts | Consulta de idiomas, tamaños, alérgenos y actualización de suplementos |
| menuDiarioRepository.ts | Gestión del menú diario, platos, historial y platos recordados |

Esta separación permitirá que los services se encarguen
posteriormente de las validaciones y de la lógica de negocio,
sin tener que incluir directamente las consultas SQL.

## Inyección SQL

La inyección SQL es una vulnerabilidad que puede producirse
cuando los datos introducidos por un usuario se incorporan
directamente a una sentencia SQL como parte del código.

Un atacante podría intentar modificar el comportamiento de
una consulta para acceder a información o realizar operaciones
no autorizadas.

Para evitar este problema, las consultas dinámicas de los
repositories utilizan parámetros proporcionados mediante
las plantillas etiquetadas del driver de Neon.

### Ejemplo del proyecto

```ts
const categorias = await sql`
    SELECT id, nombre
    FROM categoria
    WHERE id = ${id}
`
```

El valor del identificador se transmite como un parámetro,
separado de la estructura de la sentencia SQL.

De esta forma, los datos introducidos no se interpretan
como instrucciones SQL.

La parametrización no sustituye a la validación de los datos
ni a la autorización de los usuarios.

## Transacciones

Algunas operaciones requieren modificar varias tablas
relacionadas.

Por ejemplo, al crear un producto puede ser necesario insertar:

- El producto.
- Su traducción.
- Los tamaños y precios asociados.
- Los alérgenos correspondientes.

Estas operaciones se agrupan mediante transacciones utilizando:

```ts
await sql.transaction(consultas)
```

Una transacción permite ejecutar varias operaciones como
una única unidad de trabajo.

Si todas las operaciones se completan correctamente, los
cambios se guardan.

Si alguna operación falla, se realiza un rollback para
deshacer los cambios de la transacción.

Esto evita que se almacenen datos incompletos o inconsistentes.

Las transacciones se utilizan en operaciones relacionadas
con categorías, productos y menús diarios.

## Gestión de errores

El archivo server/lib/erroresDb.ts centraliza la identificación
y transformación de los errores de PostgreSQL.

Se utilizan los códigos SQLSTATE para identificar diferentes
tipos de errores.

| Código | Significado |
|---|---|
| 23505 | Incumplimiento de una restricción UNIQUE |
| 23503 | Incumplimiento de una clave foránea |
| 23514 | Incumplimiento de una restricción CHECK |
| 23502 | Incumplimiento de una restricción NOT NULL |
| 22P02 | Formato de datos incorrecto |

Los errores se transforman en mensajes comprensibles sin
necesidad de mostrar detalles internos de PostgreSQL.

Durante la implementación de la API REST, estos errores
se asociarán a los códigos de respuesta HTTP correspondientes.

## Integridad de los datos

La base de datos utiliza restricciones para garantizar
la integridad de la información.

Entre ellas se encuentran:

- Claves primarias UUID.
- Claves foráneas.
- Restricciones UNIQUE.
- Restricciones CHECK.
- Restricciones NOT NULL.
- Valores por defecto.

Estas restricciones complementan las validaciones que se
implementarán posteriormente en el backend.

La disponibilidad de los productos sustituye a la gestión
tradicional de unidades de stock, siguiendo la adaptación
autorizada por el tutor.

## Pruebas realizadas

Las pruebas se han ejecutado utilizando datos simulados
en la rama development de Neon.

### Pruebas de conexión y repositories

Archivo: server/pruebaConexion.ts

Comando:

```bash
npm run test:db
```

Se ha comprobado:

- La conexión con PostgreSQL.
- La recuperación de categorías y productos.
- La recuperación de traducciones.
- La creación, edición y eliminación de categorías.
- La creación, edición y eliminación de productos.
- La gestión de tamaños, precios y alérgenos.
- La modificación de la disponibilidad.
- La separación entre productos públicos y administrativos.
- La gestión del menú diario.
- La creación y edición de platos del menú.
- La recuperación de platos recordados para autocompletado.
- La creación y edición de menús completos.

### Pruebas de seguridad

Archivo: server/pruebaSeguridad.ts

Comando:

```bash
npm run test:seguridad
```

Se ha introducido una cadena de prueba con sintaxis SQL
dentro de una consulta parametrizada.

La consulta no devolvió registros, comprobando que la entrada
se trató como un valor y no como instrucciones SQL.

También se ha provocado un error de clave foránea durante
la creación de un menú completo.

PostgreSQL devolvió el código 23503 y se comprobó que
la transacción no dejó menús ni platos recordados parciales.

### Pruebas de persistencia

Archivo: server/pruebaPersistencia.ts

Comandos:

```bash
npm run test:persistencia -- crear
npm run test:persistencia -- comprobar ID
npm run test:persistencia -- limpiar ID
```

Se creó una categoría mediante un proceso de Node.js.

Posteriormente se recuperó la misma categoría desde una
ejecución independiente, comprobando que conservaba su
identificador y sus datos.

Finalmente se eliminó la categoría temporal y se verificó
que ya no existía en PostgreSQL.

Esta prueba demuestra que la información permanece almacenada
aunque finalice el proceso que la creó.

La persistencia tras reiniciar el servidor Express se
comprobará durante las pruebas de integración.

### Pruebas auxiliares

Archivo: server/pruebasAuxiliares.ts

Comando:

```bash
npm run test:auxiliares
```

Se ha comprobado:

- La modificación del suplemento de un tamaño.
- La eliminación de menús anteriores a una fecha.
- La conservación de los menús que no superan dicha antigüedad.
- La limpieza de los registros temporales utilizados.

## Resultados

| Prueba | Resultado |
|---|---|
| Conexión con PostgreSQL | Correcto |
| Operaciones CRUD comprobadas | Correcto |
| Recuperación de traducciones | Correcto |
| Consultas parametrizadas | Correcto |
| Rollback de transacciones | Correcto |
| Persistencia entre ejecuciones | Correcto |
| Actualización de suplementos | Correcto |
| Limpieza del historial | Correcto |

## Medidas de seguridad implementadas

- Credenciales almacenadas en variables de entorno.
- Exclusión del archivo .env del repositorio.
- Separación de los entornos de desarrollo y producción.
- Consultas parametrizadas.
- Uso de transacciones.
- Restricciones de integridad en PostgreSQL.
- Gestión centralizada de errores de acceso a datos.

## Trabajo pendiente

La capa de persistencia está implementada, pero todavía
no constituye una aplicación completamente protegida.

En las siguientes fases se implementarán:

- La API REST mediante Express.
- Las validaciones de las peticiones.
- La lógica de negocio mediante services.
- La autenticación y autorización.
- La protección de las operaciones administrativas.
- Las pruebas de integración.
- La conexión del frontend con la API.

## Conclusión

La implementación del patrón Repository permite separar
el acceso a los datos del resto de responsabilidades.

PostgreSQL proporciona almacenamiento persistente y
restricciones de integridad, mientras que las consultas
parametrizadas y las transacciones contribuyen a mejorar
la seguridad y consistencia de las operaciones.