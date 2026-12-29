# Diseño del modelo de datos

## 1. Introducción

El modelo de datos de la aplicación se ha diseñado teniendo en cuenta las necesidades del restaurante El Rincón de José y Paula.

Su objetivo es organizar la información de forma relacional, evitando la duplicidad de datos y facilitando la gestión de la carta, el menú del día, los alérgenos, las traducciones y los usuarios.

Para su posterior implementación se utilizará PostgreSQL mediante Neon.

## 2. Entidades

| Entidad | Responsabilidad |
|---|---|
| Categoria | Agrupar los productos de la carta. |
| Producto | Almacenar los productos disponibles en la carta. |
| Tamano | Definir los tamaños de los bocadillos y el precio de los extras. |
| Alergeno | Almacenar los diferentes alérgenos. |
| MenuDiario | Gestionar el menú correspondiente a cada fecha. |
| PlatoMenu | Almacenar los primeros, segundos y postres de cada menú. |
| Idioma | Definir los idiomas disponibles. |
| TraduccionCategoria | Almacenar las traducciones de las categorías. |
| TraduccionProducto | Almacenar las traducciones de los productos. |
| TraduccionAlergeno | Almacenar las traducciones de los alérgenos. |
| TraduccionPlatoMenu | Almacenar las traducciones de los platos del menú. |
| Usuario | Gestionar el acceso al panel de administración. |
| PlatoRecordado | Almacenar sugerencias para el autocompletado de platos. |
| TraduccionPlatoRecordado | Almacenar las traducciones de los platos recordados. |

## 3. Relaciones

| Entidades | Relación | Cardinalidad |
|---|---|---|
| Categoria - Producto | Contiene | 1:N |
| Producto - Tamano | Tiene | N:M |
| Producto - Alergeno | Contiene | N:M |
| MenuDiario - PlatoMenu | Incluye | 1:N |
| PlatoMenu - Alergeno | Contiene | N:M |
| Categoria - TraduccionCategoria | Tiene | 1:N |
| Producto - TraduccionProducto | Tiene | 1:N |
| Alergeno - TraduccionAlergeno | Tiene | 1:N |
| PlatoMenu - TraduccionPlatoMenu | Tiene | 1:N |
| Idioma - TraduccionCategoria | Tiene | 1:N |
| Idioma - TraduccionProducto | Tiene | 1:N |
| Idioma - TraduccionAlergeno | Tiene | 1:N |
| Idioma - TraduccionPlatoMenu | Tiene | 1:N |
| PlatoRecordado - TraduccionPlatoRecordado | Tiene | 1:N |
| Idioma - TraduccionPlatoRecordado | Tiene | 1:N |

La entidad Usuario no tiene relaciones con otras entidades, ya que inicialmente no será necesario registrar qué usuario realiza cada modificación.

## 4. Diagrama entidad-relación

```mermaid
erDiagram
    CATEGORIA ||--o{ PRODUCTO : contiene

    PRODUCTO ||--o{ PRODUCTO_TAMANO : tiene
    TAMANO ||--o{ PRODUCTO_TAMANO : define

    PRODUCTO ||--o{ PRODUCTO_ALERGENO : contiene
    ALERGENO ||--o{ PRODUCTO_ALERGENO : identifica

    MENU_DIARIO ||--o{ PLATO_MENU : incluye
    PLATO_MENU ||--o{ PLATO_MENU_ALERGENO : contiene
    ALERGENO ||--o{ PLATO_MENU_ALERGENO : identifica

    CATEGORIA ||--o{ TRADUCCION_CATEGORIA : tiene
    PRODUCTO ||--o{ TRADUCCION_PRODUCTO : tiene
    ALERGENO ||--o{ TRADUCCION_ALERGENO : tiene
    PLATO_MENU ||--o{ TRADUCCION_PLATO_MENU : tiene
    PLATO_RECORDADO ||--o{ TRADUCCION_PLATO_RECORDADO : tiene

    IDIOMA ||--o{ TRADUCCION_CATEGORIA : define
    IDIOMA ||--o{ TRADUCCION_PRODUCTO : define
    IDIOMA ||--o{ TRADUCCION_ALERGENO : define
    IDIOMA ||--o{ TRADUCCION_PLATO_MENU : define
    IDIOMA ||--o{ TRADUCCION_PLATO_RECORDADO : define

    USUARIO {
        uuid id PK
        varchar nombre
        varchar email
        text password_hash
        varchar rol
    }
```

## 5. Modelo relacional

El modelo entidad-relación se transforma en un modelo relacional compuesto por 17 tablas.

Las relaciones 1:N se representan mediante claves foráneas, mientras que las relaciones N:M requieren tablas intermedias.

### Carta

- CATEGORIA (id, nombre, descripcion, seccion)
- PRODUCTO (id, nombre, descripcion, precio, imagen, disponible, categoria_id)
- TAMANO (id, nombre, precio_extra)
- PRODUCTO_TAMANO (producto_id, tamano_id, precio)

### Alérgenos

- ALERGENO (id, nombre)
- PRODUCTO_ALERGENO (producto_id, alergeno_id)

### Menú diario

- MENU_DIARIO (id, fecha, precio, publicado, imagen)
- PLATO_MENU (id, nombre, disponible, tipo, menu_diario_id)
- PLATO_MENU_ALERGENO (plato_menu_id, alergeno_id)
- PLATO_RECORDADO (id, nombre, tipo)

### Idiomas y traducciones

- IDIOMA (codigo, nombre)
- TRADUCCION_CATEGORIA (id, nombre, descripcion, categoria_id, idioma_codigo)
- TRADUCCION_PRODUCTO (id, nombre, descripcion, producto_id, idioma_codigo)
- TRADUCCION_ALERGENO (id, nombre, alergeno_id, idioma_codigo)
- TRADUCCION_PLATO_MENU (id, nombre, plato_menu_id, idioma_codigo)
- TRADUCCION_PLATO_RECORDADO (id, nombre, plato_recordado_id, idioma_codigo)

### Usuarios

- USUARIO (id, nombre, email, password_hash, rol)

Las tablas intermedias utilizan claves primarias compuestas por las claves foráneas de las entidades que relacionan.

## 6. Tipos de datos

| Atributo | Tipo PostgreSQL |
|---|---|
| Identificadores | UUID |
| Nombres | VARCHAR |
| Descripciones | TEXT |
| Precios y suplementos | NUMERIC(10,2) |
| Imágenes | TEXT |
| Disponibilidad | BOOLEAN |
| Estado de publicación | BOOLEAN |
| Fecha | DATE |
| Código de idioma | VARCHAR(10) |
| Tipo de plato | VARCHAR(20) |
| Correo electrónico | VARCHAR(255) |
| Hash de contraseña | TEXT |
| Rol | VARCHAR(20) |

## 7. Restricciones y reglas de integridad

Para garantizar la integridad de los datos se utilizarán las siguientes restricciones:

- PRIMARY KEY: identificar de forma única cada registro.
- FOREIGN KEY: establecer relaciones entre tablas.
- NOT NULL: evitar valores nulos en atributos obligatorios.
- UNIQUE: evitar valores o combinaciones duplicadas.
- CHECK: validar los valores introducidos.
- DEFAULT: establecer valores por defecto.

### Eliminación de registros

Se utilizará ON DELETE RESTRICT cuando sea necesario impedir la eliminación de registros que estén siendo utilizados por otras entidades, como una categoría con productos asociados.

Se utilizará ON DELETE CASCADE cuando los registros dependientes no tengan sentido sin su entidad principal, como las traducciones de un producto eliminado.

### Reglas de negocio

- Los precios de venta deben ser superiores a cero.
- Los suplementos no pueden ser negativos.
- Cada producto pertenece a una única categoría.
- Un producto puede tener diferentes tamaños y precios asociados.
- Cada menú diario corresponde a una única fecha.
- Cada plato del menú pertenece a un único menú.
- Los menús se crean inicialmente sin publicar.
- Los menús estructurados deben contener primeros y segundos disponibles antes de publicarse.
- Los menús publicados como imagen no requieren introducir manualmente sus platos.
- Los suplementos por ingrediente extra dependen exclusivamente del tamaño.
- Los platos recordados son independientes del historial de menús.
- Está prevista la conservación del historial durante diez días.
- Los productos y platos pueden marcarse como no disponibles.
- No pueden existir traducciones duplicadas de una entidad en un mismo idioma.
- La ausencia de alérgenos registrados no implica que un plato esté libre de alérgenos.

## 8. Gestión de idiomas

La información original se almacenará en español.

Las traducciones del contenido dinámico se almacenarán en tablas independientes, relacionadas con la entidad original y el idioma correspondiente.

Esto permitirá incorporar nuevos idiomas sin modificar la estructura de las tablas principales.

Los textos estáticos de la interfaz se gestionarán mediante diccionarios en el frontend.

Los nombres de los tamaños de los bocadillos se conservarán en su idioma original por ser denominaciones características del restaurante.

## 9. Usuarios y permisos

Inicialmente solo existirá el rol de administrador.

| Funcionalidad | Visitante | Administrador |
|---|---|---|
| Consultar carta | Sí | Sí |
| Consultar menú diario | Sí | Sí |
| Consultar alérgenos | Sí | Sí |
| Cambiar idioma | Sí | Sí |
| Gestionar categorías | No | Sí |
| Gestionar productos | No | Sí |
| Gestionar menú diario | No | Sí |
| Modificar disponibilidad | No | Sí |

Los visitantes no necesitarán registrarse para utilizar la aplicación.

El administrador deberá autenticarse para acceder al panel de administración. Las contraseñas se almacenarán mediante un hash seguro y las operaciones protegidas se validarán desde el backend.

## 10. Adecuación a la práctica 6

El modelo está preparado para su posterior implementación mediante PostgreSQL y Neon.

Se aplicarán los conceptos de bases de datos relacionales estudiados en la práctica, como:

- Normalización.
- Claves primarias y foráneas.
- Identificadores UUID.
- Restricciones e integridad referencial.
- Relaciones 1:N y N:M.
- Consultas mediante JOIN.
- Consultas parametrizadas.

El esquema relacional se encuentra implementado mediante el archivo sql/schema.sql y ha sido verificado en Neon.

Las decisiones de implementación se encuentran documentadas en [Arquitectura de la base de datos](arquitectura-datos.md).