# Análisis y consultas SQL

## 1. Introducción

Este documento recoge las operaciones SQL realizadas
durante la implementación de la base de datos del
restaurante El Rincón de José y Paula.

Las pruebas se han realizado mediante PostgreSQL y
el SQL Editor de Neon, utilizando la rama development.

## 2. Datos iniciales

El archivo sql/seed.sql contiene los datos iniciales
necesarios para comprobar el funcionamiento de la aplicación.

Los datos proceden de los mocks utilizados durante
el desarrollo del frontend.

| Tabla | Registros iniciales |
|---|---:|
| categoria | 11 |
| producto | 13 |
| tamano | 5 |
| producto_tamano | 12 |
| alergeno | 14 |
| producto_alergeno | 17 |
| menu_diario | 1 |
| plato_menu | 8 |
| plato_menu_alergeno | 1 |
| plato_recordado | 8 |
| idioma | 2 |
| traduccion_categoria | 11 |
| traduccion_producto | 13 |
| traduccion_alergeno | 14 |
| traduccion_plato_menu | 8 |
| traduccion_plato_recordado | 8 |
| usuario | 0 |
| Total | 146 |

Los datos son simulados y se utilizan exclusivamente
durante el desarrollo.

La información real del restaurante se introducirá
en el entorno de producción después de verificar
los precios, ingredientes y alérgenos.

Los usuarios se crearán posteriormente durante
la implementación de la autenticación.

## 3. Inserción de datos

La sentencia INSERT permite introducir registros
en una tabla.

Por ejemplo:

```sql
INSERT INTO categoria (nombre, seccion)
VALUES ('Raciones', 'carta')
ON CONFLICT DO NOTHING;
```

Los identificadores UUID se generan automáticamente
mediante los valores por defecto definidos en schema.sql.

Para insertar registros relacionados se utilizan
consultas SELECT que permiten obtener los identificadores
de las entidades existentes.

Ejemplo:

```sql
INSERT INTO producto (
    nombre,
    precio,
    categoria_id
)
SELECT
    'Patatas bravas',
    6.50,
    id
FROM categoria
WHERE nombre = 'Raciones'
AND seccion = 'carta'
ON CONFLICT DO NOTHING;
```

De esta forma no es necesario conocer previamente
los identificadores UUID generados.

## 4. Consultas SELECT

La sentencia SELECT permite recuperar información
almacenada en la base de datos.

```sql
SELECT * FROM producto;
```

También permite seleccionar determinados atributos
y filtrar los resultados.

```sql
SELECT nombre, precio
FROM producto
WHERE disponible = TRUE
ORDER BY nombre;
```

Esta consulta permite obtener los productos disponibles
ordenados alfabéticamente.

## 5. INNER JOIN

INNER JOIN permite combinar registros de diferentes
tablas cuando existe una coincidencia entre ellos.

Por ejemplo, para obtener los productos junto con
sus categorías:

```sql
SELECT
    producto.nombre AS producto,
    producto.precio,
    categoria.nombre AS categoria
FROM producto

INNER JOIN categoria
    ON producto.categoria_id = categoria.id

ORDER BY categoria.nombre, producto.nombre;
```

La consulta relaciona la clave foránea categoria_id
con la clave primaria de categoria.

Solo devuelve las filas que cumplen la condición
de unión.

## 6. Relaciones N:M mediante JOIN

Las relaciones muchos a muchos requieren tablas
intermedias.

Para consultar los tamaños y precios de los productos
se utilizan tres tablas:

- producto
- producto_tamano
- tamano

```sql
SELECT
    producto.nombre AS producto,
    tamano.nombre AS tamano,
    producto_tamano.precio,
    tamano.precio_extra
FROM producto_tamano

INNER JOIN producto
    ON producto_tamano.producto_id = producto.id

INNER JOIN tamano
    ON producto_tamano.tamano_id = tamano.id

ORDER BY producto.nombre, producto_tamano.precio;
```

Esta consulta permite obtener los precios específicos
de cada producto según su tamaño.

El precio del ingrediente adicional pertenece
al tamaño y es compartido por los productos
que utilizan dicho tamaño.

## 7. LEFT JOIN

LEFT JOIN conserva todos los registros de la tabla
izquierda, aunque no tengan coincidencias en la
tabla derecha.

Ejemplo:

```sql
SELECT
    producto.nombre AS producto,
    alergeno.nombre AS alergeno
FROM producto

LEFT JOIN producto_alergeno
    ON producto.id = producto_alergeno.producto_id

LEFT JOIN alergeno
    ON producto_alergeno.alergeno_id = alergeno.id

ORDER BY producto.nombre;
```

Si un producto no tiene alérgenos registrados,
aparecerá igualmente en el resultado, pero el
nombre del alérgeno será NULL.

La ausencia de alérgenos registrados no significa
que el producto esté libre de alérgenos.

### Diferencias entre INNER JOIN y LEFT JOIN

| INNER JOIN | LEFT JOIN |
|---|---|
| Devuelve únicamente coincidencias. | Conserva las filas de la tabla izquierda. |
| Excluye registros sin relaciones. | Devuelve NULL cuando no existe coincidencia. |
| Útil para consultar relaciones existentes. | Útil cuando la relación es opcional. |

Por ejemplo, las patatas bravas no tienen alérgenos
asignados en los datos simulados.

Con INNER JOIN no aparecerían en la consulta de
alérgenos, mientras que con LEFT JOIN sí aparecerían.

## 8. Traducciones y COALESCE

Las traducciones se almacenan en tablas independientes.

Para obtener el contenido traducido se utiliza LEFT JOIN
junto con COALESCE.

```sql
SELECT
    producto.id,
    COALESCE(
        traduccion_producto.nombre,
        producto.nombre
    ) AS nombre,
    COALESCE(
        traduccion_producto.descripcion,
        producto.descripcion
    ) AS descripcion,
    producto.precio
FROM producto

LEFT JOIN traduccion_producto
    ON producto.id = traduccion_producto.producto_id
    AND traduccion_producto.idioma_codigo = 'en';
```

COALESCE devuelve el primer valor que no es NULL.

Si una traducción no existe, se utiliza la información
original del producto.

Esto evita mostrar campos vacíos cuando el administrador
todavía no ha introducido una traducción.

Su funcionamiento es similar al operador de coalescencia
nula de TypeScript:

```typescript
traduccion?.nombre ?? producto.nombre
```

## 9. UPDATE

La sentencia UPDATE permite modificar información
de registros existentes.

Se ha realizado una prueba de modificación del precio
de las patatas bravas.

```sql
BEGIN;

UPDATE producto
SET precio = 7.50
WHERE nombre = 'Patatas bravas'
AND categoria_id = (
    SELECT id
    FROM categoria
    WHERE nombre = 'Raciones'
    AND seccion = 'carta'
)
RETURNING nombre, precio;

ROLLBACK;
```

La cláusula WHERE permite seleccionar exclusivamente
el registro que queremos modificar.

RETURNING devuelve los datos del registro actualizado.

La operación se ha realizado dentro de una transacción
para conservar posteriormente el precio original.

## 10. Gestión de disponibilidad

El enunciado original incluye una operación
de actualización de stock.

Tras consultar al tutor, se ha autorizado su adaptación
a una operación de modificación de disponibilidad,
ya que el restaurante no necesita gestionar cantidades
de existencias mediante la aplicación.

La disponibilidad se representa mediante un atributo
BOOLEAN en la tabla producto.

```sql
BEGIN;

UPDATE producto
SET disponible = FALSE
WHERE nombre = 'Bocadillo de tortilla'
AND categoria_id = (
    SELECT id
    FROM categoria
    WHERE nombre = 'Bocadillos'
    AND seccion = 'carta'
)
RETURNING nombre, disponible;

ROLLBACK;
```

Esta operación permite desactivar temporalmente
un producto sin eliminar sus datos, precios,
traducciones o relaciones.

El producto podrá volver a estar disponible
estableciendo el atributo en TRUE.

La consulta pública de productos deberá recuperar
únicamente aquellos que estén disponibles.

## 11. DELETE

DELETE permite eliminar registros de una tabla.

Para comprobar su funcionamiento se ha creado
un producto temporal y posteriormente se ha eliminado.

```sql
BEGIN;

INSERT INTO producto (
    nombre,
    precio,
    categoria_id
)
SELECT
    'Producto temporal prueba SQL',
    5.00,
    id
FROM categoria
WHERE nombre = 'Raciones'
AND seccion = 'carta'
RETURNING id, nombre, precio;

DELETE FROM producto
WHERE nombre = 'Producto temporal prueba SQL'
AND categoria_id = (
    SELECT id
    FROM categoria
    WHERE nombre = 'Raciones'
    AND seccion = 'carta'
)
RETURNING id, nombre;

SELECT COUNT(*) AS productos_restantes
FROM producto
WHERE nombre = 'Producto temporal prueba SQL';

ROLLBACK;
```

La consulta de comprobación devuelve cero registros.

Las políticas ON DELETE CASCADE y ON DELETE RESTRICT
definidas en el esquema garantizan que la eliminación
respeta la integridad referencial.

## 12. GROUP BY y COUNT()

GROUP BY permite agrupar registros que comparten
determinados valores.

COUNT() permite contar los registros de cada grupo.

Para obtener el número de productos por categoría:

```sql
SELECT
    categoria.nombre AS categoria,
    COUNT(producto.id) AS total_productos
FROM categoria

LEFT JOIN producto
    ON categoria.id = producto.categoria_id

GROUP BY
    categoria.id,
    categoria.nombre

ORDER BY total_productos DESC;
```

Se utiliza LEFT JOIN para incluir también las categorías
que no contienen productos.

COUNT(producto.id) ignora los valores NULL, permitiendo
obtener cero para las categorías sin productos.

En cambio, COUNT(*) contaría también la fila generada
por la unión aunque no exista un producto asociado.

Con los datos iniciales, las categorías Raciones
y Bocadillos contienen dos productos cada una.

Las nueve categorías restantes contienen un producto
cada una.

También se ha consultado el número de productos
agrupados por disponibilidad:

```sql
SELECT
    disponible,
    COUNT(*) AS total_productos
FROM producto
GROUP BY disponible;
```

## 13. Consulta del menú diario

El menú diario se obtiene relacionando el menú
con los platos que contiene y sus traducciones.

```sql
SELECT
    menu_diario.fecha,
    menu_diario.precio,
    menu_diario.publicado,
    plato_menu.tipo,
    plato_menu.nombre AS nombre_es,
    traduccion_plato_menu.nombre AS nombre_en
FROM menu_diario

INNER JOIN plato_menu
    ON menu_diario.id = plato_menu.menu_diario_id

LEFT JOIN traduccion_plato_menu
    ON plato_menu.id = traduccion_plato_menu.plato_menu_id
    AND traduccion_plato_menu.idioma_codigo = 'en'

WHERE menu_diario.fecha = '2026-12-22'

ORDER BY
    CASE plato_menu.tipo
        WHEN 'primero' THEN 1
        WHEN 'segundo' THEN 2
        WHEN 'postre' THEN 3
    END,
    plato_menu.nombre;
```

La expresión CASE permite establecer un orden
personalizado para mostrar los primeros, segundos
y postres.

## 14. Prevención de duplicados

El archivo seed.sql utiliza ON CONFLICT DO NOTHING
para evitar insertar registros que entrarían en
conflicto con las restricciones de unicidad.

En las tablas donde no existe una restricción
de unicidad apropiada, como plato_menu, se utiliza
NOT EXISTS para comprobar si el registro ya existe.

También se utiliza DISTINCT para eliminar filas
duplicadas de los resultados de determinadas consultas.

Estas medidas permiten ejecutar nuevamente los datos
iniciales sin generar duplicados en ejecuciones sucesivas.

El script no está destinado a actualizar los datos
existentes, sino a introducir los datos iniciales.

## 15. Transacciones

Las transacciones permiten agrupar diferentes
operaciones SQL en una única unidad de trabajo.

- BEGIN: inicia una transacción.
- COMMIT: confirma los cambios.
- ROLLBACK: deshace los cambios no confirmados.

El archivo seed.sql está contenido dentro de una
transacción para garantizar la consistencia de las
inserciones.

Las operaciones de prueba de modificación y eliminación
se han realizado utilizando ROLLBACK para no alterar
los datos iniciales.

## 16. Reproducibilidad

Se ha comprobado que los archivos schema.sql y seed.sql
permiten reproducir la estructura y los datos iniciales
de la aplicación.

Para ello se ha realizado el siguiente procedimiento:

1. Iniciar una transacción.
2. Crear un esquema independiente llamado prueba_seed.
3. Ejecutar schema.sql.
4. Ejecutar seed.sql.
5. Comprobar los registros de las 17 tablas.
6. Ejecutar nuevamente las inserciones de seed.sql.
7. Comprobar que no se han generado registros duplicados.
8. Ejecutar ROLLBACK.
9. Verificar que prueba_seed ya no existe.
10. Comprobar que los productos originales se conservan.

Durante esta prueba se han omitido temporalmente las
instrucciones BEGIN y COMMIT del seed copiado para
mantener toda la operación dentro de una única
transacción.

El archivo original no se ha modificado.

La prueba ha finalizado correctamente.

## 17. Resultados de las pruebas

Fecha de realización: 29 de diciembre de 2026.

Entorno: rama development de Neon.

| Prueba | Resultado |
|---|---|
| Inserción de categorías | Correcto |
| Inserción de productos | Correcto |
| Asociación de tamaños y precios | Correcto |
| Asociación de alérgenos | Correcto |
| Inserción de traducciones | Correcto |
| Inserción del menú diario | Correcto |
| Inserción de platos recordados | Correcto |
| Consultas SELECT | Correcto |
| Consultas INNER JOIN | Correcto |
| Consultas LEFT JOIN | Correcto |
| Consultas GROUP BY y COUNT() | Correcto |
| Modificación de precios | Correcto |
| Actualización de disponibilidad | Correcto |
| Inserción y eliminación temporal | Correcto |
| Reproducibilidad del esquema y datos | Correcto |
| Prevención de duplicados | Correcto |
| Conservación de los datos originales | Correcto |

La base de datos de desarrollo contiene también algunos
registros adicionales procedentes de las pruebas
anteriores del esquema.

## 18. Conclusiones

Durante esta fase se ha trabajado directamente
con PostgreSQL mediante consultas SQL.

Se han aplicado los conceptos de inserción,
modificación, eliminación y consulta de registros,
así como relaciones, agrupaciones, traducciones
y transacciones.

La base de datos está preparada para ser utilizada
por la futura API REST.

La siguiente fase consistirá en implementar una capa
de persistencia mediante TypeScript y el driver de Neon,
separando el acceso a datos de la lógica de negocio.