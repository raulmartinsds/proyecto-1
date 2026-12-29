# Arquitectura de la base de datos

## 1. Introducción

La aplicación del restaurante El Rincón de José y Paula utiliza
PostgreSQL como sistema gestor de bases de datos relacional
y Neon como proveedor de infraestructura.

El objetivo es garantizar la persistencia, integridad y
consistencia de la información gestionada por la aplicación.

## 2. Infraestructura

- Sistema gestor: PostgreSQL 18.
- Proveedor: Neon.
- Proyecto: el-rincon.
- Base de datos: el_rincon.
- Región: Frankfurt.

Se utilizan dos ramas de base de datos:

- production: destinada al entorno de producción.
- development: destinada al desarrollo y las pruebas.

Las modificaciones y pruebas iniciales se realizan en
development para no afectar al entorno de producción.

La cadena de conexión se almacena mediante la variable
de entorno DATABASE_URL en el servidor.

Las credenciales no se incluyen en el repositorio.

## 3. Esquema de la base de datos

El esquema se encuentra definido en sql/schema.sql
mediante sentencias DDL de PostgreSQL.

Actualmente está compuesto por 17 tablas.

### Carta

- categoria
- producto
- tamano
- producto_tamano

### Alérgenos

- alergeno
- producto_alergeno
- plato_menu_alergeno

### Menú diario

- menu_diario
- plato_menu
- plato_recordado

### Idiomas y traducciones

- idioma
- traduccion_categoria
- traduccion_producto
- traduccion_alergeno
- traduccion_plato_menu
- traduccion_plato_recordado

### Administración

- usuario

## 4. Claves primarias

Las entidades principales utilizan identificadores UUID
generados automáticamente mediante gen_random_uuid().

Ejemplo:

```sql
id UUID PRIMARY KEY DEFAULT gen_random_uuid()
```

Esto permite identificar cada registro de forma única
sin depender de identificadores numéricos secuenciales.

La tabla idioma utiliza su código como clave primaria
natural, por ejemplo, es o en.

Las tablas intermedias utilizan claves primarias compuestas.

Ejemplo:

```sql
PRIMARY KEY (producto_id, tamano_id)
```

De esta forma se impide registrar dos veces la misma
asociación entre un producto y un tamaño.

## 5. Claves foráneas

Las claves foráneas permiten relacionar registros de
diferentes tablas y garantizar la integridad referencial.

Por ejemplo, cada producto pertenece a una categoría:

```sql
FOREIGN KEY (categoria_id)
    REFERENCES categoria(id)
    ON DELETE RESTRICT
```

No se puede asociar un producto a una categoría inexistente.

El esquema contiene 18 claves foráneas.

## 6. Restricciones

Se utilizan las siguientes restricciones:

| Restricción | Finalidad |
|---|---|
| PRIMARY KEY | Identificar registros de forma única. |
| FOREIGN KEY | Garantizar la integridad referencial. |
| NOT NULL | Impedir valores nulos en campos obligatorios. |
| UNIQUE | Evitar registros o asociaciones duplicadas. |
| DEFAULT | Establecer valores iniciales. |
| CHECK | Garantizar que los datos cumplen determinadas condiciones. |

También se utilizan índices únicos sobre expresiones
para impedir determinados duplicados ignorando las
mayúsculas y los espacios exteriores.

Ejemplo:

```sql
CREATE UNIQUE INDEX categoria_nombre_seccion_unique
ON categoria (LOWER(TRIM(nombre)), seccion);
```

Esto impide registrar categorías con el mismo nombre
dentro de una misma sección.

## 7. Políticas de eliminación

### ON DELETE RESTRICT

Impide eliminar un registro cuando existen otros registros
que dependen de él.

Se utiliza, entre otros casos, para:

- Categorías que contienen productos.
- Tamaños asociados a productos.
- Alérgenos utilizados en productos o platos.
- Idiomas que contienen traducciones.

### ON DELETE CASCADE

Elimina automáticamente los registros dependientes
cuando se elimina su entidad principal.

Se utiliza, entre otros casos, para:

- Traducciones de productos eliminados.
- Asociaciones entre productos y tamaños.
- Asociaciones entre productos y alérgenos.
- Platos pertenecientes a un menú eliminado.
- Traducciones de platos eliminados.

La elección depende de si el registro relacionado
puede conservarse de forma independiente.

## 8. Normalización

El modelo se ha diseñado siguiendo los principios
de normalización relacional.

### Primera forma normal (1FN)

Los atributos almacenan valores individuales.

Los alérgenos y tamaños no se almacenan como listas
dentro de un campo de producto, sino mediante tablas
independientes y relaciones.

### Segunda forma normal (2FN)

Los atributos de las tablas con claves compuestas
dependen de la totalidad de la clave primaria.

Por ejemplo, el precio de producto_tamano depende
tanto del producto como del tamaño seleccionado.

### Tercera forma normal (3FN)

Se separa la información que posee una responsabilidad
independiente para evitar dependencias transitivas
innecesarias.

Por ejemplo, el suplemento por ingrediente extra
se almacena en la tabla tamano, puesto que depende
del tamaño y no del producto concreto.

## 9. Gestión de precios y suplementos

Los importes económicos utilizan NUMERIC(10,2)
para representar cantidades decimales con precisión.

Un producto puede tener un precio único o diferentes
precios según su tamaño.

El precio específico de cada combinación se almacena
en producto_tamano.

El suplemento por ingrediente adicional se almacena
en tamano y es común a todos los bocadillos que
utilicen dicho tamaño.

Esto evita duplicar el suplemento en cada producto.

Los precios de venta deben ser superiores a cero
y los suplementos no pueden ser negativos.

La coherencia entre el precio base y los precios
por tamaño se gestionará desde el backend.

## 10. Gestión del menú diario

Cada menú corresponde a una única fecha.

La fecha dispone de una restricción UNIQUE.

Los menús se crean inicialmente sin publicar y pueden
almacenar platos relacionados o una referencia a una imagen.

Se contemplan tres formas de creación:

- Introducción manual mediante formulario.
- Publicación de una imagen del menú.
- Extracción de información de una imagen mediante IA
  y posterior revisión del formulario.

La extracción mediante IA se implementará posteriormente.

El precio puede ser nulo durante la preparación de un
borrador o cuando el menú se publica como imagen.

La base de datos impide publicar un menú que no tenga
ni precio ni imagen.

El backend será responsable de comprobar que los menús
estructurados contienen primeros y segundos disponibles
antes de permitir su publicación.

### Historial

Está previsto conservar los menús anteriores durante
un periodo aproximado de diez días.

La consulta y eliminación automática del historial
se implementarán posteriormente en el backend.

### Autocompletado

La tabla plato_recordado almacena nombres y tipos
de platos para facilitar la creación de nuevos menús.

Es independiente de menu_diario para conservar las
sugerencias cuando se eliminen menús antiguos.

Los platos recordados pueden disponer de traducciones.

Los alérgenos deberán revisarse al incorporar un plato
a un menú, ya que el nombre no garantiza que sus
ingredientes sean siempre los mismos.

## 11. Internacionalización

El contenido original se almacena en español.

Las traducciones se guardan en tablas independientes
y se relacionan con el idioma correspondiente.

Las restricciones UNIQUE impiden almacenar más de una
traducción por entidad e idioma.

Cuando no exista una traducción de un producto o campo,
se utilizará el contenido original.

Los textos estáticos de la interfaz se gestionan
independientemente mediante el sistema de idiomas
del frontend.

## 12. Usuarios y seguridad

La tabla usuario almacena los datos necesarios para
la futura autenticación de los administradores:

- Identificador.
- Nombre.
- Correo electrónico.
- Hash de contraseña.
- Rol.

Las contraseñas no deberán almacenarse en texto plano.

La autenticación, el cálculo seguro del hash y la
autorización de las operaciones se implementarán
posteriormente en el backend.

El frontend no tendrá acceso directo a la cadena
de conexión de PostgreSQL.

## 13. Pruebas realizadas

Las pruebas se han realizado en el SQL Editor de Neon,
utilizando la rama development.

Se han comprobado:

- Creación de las 17 tablas.
- Relaciones entre diferentes entidades.
- Restricciones de integridad mediante datos de prueba.
- Validación de precios y suplementos.
- Relaciones entre productos, tamaños y alérgenos.
- Almacenamiento y traducción de platos.
- Reproducibilidad del archivo schema.sql.

Para comprobar la reproducibilidad se ha ejecutado
el esquema completo dentro de una transacción y un
esquema independiente denominado prueba_esquema.

Se ha comprobado la creación de las 17 tablas y
posteriormente se ha ejecutado ROLLBACK para deshacer
los cambios de la prueba.

Finalmente, se ha verificado que prueba_esquema
no existe y que el esquema public conserva sus
17 tablas originales.

## 14. Estado actual

El esquema relacional está implementado en la rama
development de Neon.

La aplicación frontend continúa utilizando datos simulados.

La siguiente fase consistirá en desarrollar el backend,
establecer la conexión con PostgreSQL e implementar
los servicios y endpoints de la API REST.