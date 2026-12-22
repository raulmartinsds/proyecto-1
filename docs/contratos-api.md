# Contratos de la API REST

## 1. Introducción

La comunicación entre el frontend y el backend se realizará mediante una API REST utilizando peticiones HTTP y datos en formato JSON.

El objetivo de definir los contratos antes de implementar la API es permitir que el frontend se desarrolle utilizando datos simulados que respeten las mismas estructuras que posteriormente devolverá el backend.

Todas las rutas de la API comenzarán por `/api/v1`.

## 2. Recursos de la API

| Recurso | Ruta base | Finalidad |
|---|---|---|
| Categorías | /api/v1/categorias | Gestión de las categorías de la carta. |
| Productos | /api/v1/productos | Gestión de los productos. |
| Tamaños | /api/v1/tamanos | Consulta de tamaños y suplementos. |
| Alérgenos | /api/v1/alergenos | Consulta de alérgenos. |
| Menús diarios | /api/v1/menus-diarios | Gestión del menú del día. |
| Idiomas | /api/v1/idiomas | Consulta de idiomas disponibles. |
| Autenticación | /api/v1/auth | Gestión de las sesiones de los administradores. |

No todas las tablas de la base de datos necesitarán disponer de endpoints independientes.

Por ejemplo, los tamaños y alérgenos asociados a un producto formarán parte de la respuesta del propio producto.

Las traducciones se gestionarán internamente desde el backend.

## 3. Endpoints y métodos HTTP

### Categorías

| Método | Endpoint | Operación | Acceso |
|---|---|---|---|
| GET | /api/v1/categorias | Consultar categorías. | Público |
| GET | /api/v1/categorias/:id | Consultar una categoría. | Público |
| POST | /api/v1/categorias | Crear una categoría. | Privado |
| PATCH | /api/v1/categorias/:id | Modificar una categoría. | Privado |
| DELETE | /api/v1/categorias/:id | Eliminar una categoría. | Privado |

### Productos

| Método | Endpoint | Operación | Acceso |
|---|---|---|---|
| GET | /api/v1/productos | Consultar productos. | Público |
| GET | /api/v1/productos/:id | Consultar un producto. | Público |
| POST | /api/v1/productos | Crear un producto. | Privado |
| PATCH | /api/v1/productos/:id | Modificar un producto. | Privado |
| DELETE | /api/v1/productos/:id | Eliminar un producto. | Privado |

### Menús diarios

| Método | Endpoint | Operación | Acceso |
|---|---|---|---|
| GET | /api/v1/menus-diarios/hoy | Consultar el menú publicado de hoy. | Público |
| GET | /api/v1/menus-diarios | Consultar todos los menús. | Privado |
| GET | /api/v1/menus-diarios/:id | Consultar un menú concreto. | Privado |
| POST | /api/v1/menus-diarios | Crear un menú. | Privado |
| PATCH | /api/v1/menus-diarios/:id | Modificar o publicar un menú. | Privado |
| DELETE | /api/v1/menus-diarios/:id | Eliminar un menú. | Privado |

### Platos del menú

| Método | Endpoint | Operación | Acceso |
|---|---|---|---|
| POST | /api/v1/menus-diarios/:id/platos | Añadir un plato al menú. | Privado |
| PATCH | /api/v1/menus-diarios/:id/platos/:platoId | Editar un plato. | Privado |
| DELETE | /api/v1/menus-diarios/:id/platos/:platoId | Eliminar un plato. | Privado |

### Recursos auxiliares

| Método | Endpoint | Operación | Acceso |
|---|---|---|---|
| GET | /api/v1/tamanos | Consultar tamaños y suplementos. | Público |
| GET | /api/v1/alergenos | Consultar alérgenos. | Público |
| GET | /api/v1/idiomas | Consultar idiomas disponibles. | Público |

### Autenticación

| Método | Endpoint | Operación | Acceso |
|---|---|---|---|
| POST | /api/v1/auth/login | Iniciar sesión. | Público |
| POST | /api/v1/auth/logout | Cerrar sesión. | Privado |
| GET | /api/v1/auth/me | Consultar el usuario autenticado. | Privado |

No se implementará inicialmente el registro público de usuarios.

## 4. Parámetros de las peticiones

### Parámetros de ruta

| Parámetro | Tipo | Finalidad |
|---|---|---|
| id | UUID | Identificar un recurso concreto. |
| platoId | UUID | Identificar un plato dentro de un menú. |

### Parámetros de consulta

| Parámetro | Tipo | Finalidad |
|---|---|---|
| idioma | String | Seleccionar el idioma del contenido. |
| fecha | YYYY-MM-DD | Consultar menús administrativos de una fecha concreta. |

El idioma por defecto será el español.

Ejemplo:

```http
GET /api/v1/productos?idioma=en
```

Los filtros por categoría, disponibilidad y búsqueda de productos se realizarán directamente en el frontend, debido a la cantidad reducida de información que gestionará el restaurante.

Esto permitirá reducir el número de peticiones HTTP y proporcionar una respuesta inmediata al usuario.

## 5. Estructuras de entrada y salida

Los datos mostrados en los siguientes ejemplos son ficticios.

### 5.1. Categorías

Creación de una categoría:

```http
POST /api/v1/categorias
```

```json
{
  "nombre": "Bocadillos",
  "descripcion": null
}
```

Respuesta:

```json
{
  "data": {
    "id": "uuid-categoria",
    "nombre": "Bocadillos",
    "descripcion": null
  }
}
```

Modificación de una categoría:

```http
PATCH /api/v1/categorias/:id
```

```json
{
  "nombre": "Bocadillos y montados"
}
```

### 5.2. Productos

Creación de un producto:

```http
POST /api/v1/productos
```

```json
{
  "nombre": "Bocadillo de lomo",
  "descripcion": null,
  "categoriaId": "uuid-categoria",
  "precio": 2.50,
  "imagen": null,
  "disponible": true,
  "tamanos": [
    {
      "tamanoId": "uuid-pulga",
      "precio": 2.50
    },
    {
      "tamanoId": "uuid-montado",
      "precio": 4.00
    },
    {
      "tamanoId": "uuid-bocadillo",
      "precio": 6.00
    }
  ],
  "alergenos": ["uuid-alergeno"]
}
```

Respuesta al consultar un producto:

```json
{
  "data": {
    "id": "uuid-producto",
    "nombre": "Bocadillo de lomo",
    "descripcion": null,
    "categoriaId": "uuid-categoria",
    "precio": 2.50,
    "imagen": null,
    "disponible": true,
    "tamanos": [
      {
        "id": "uuid-pulga",
        "nombre": "Pulga",
        "precio": 2.50,
        "precioExtra": 0.50
      },
      {
        "id": "uuid-montado",
        "nombre": "Montado",
        "precio": 4.00,
        "precioExtra": 0.50
      },
      {
        "id": "uuid-bocadillo",
        "nombre": "Bocadillo",
        "precio": 6.00,
        "precioExtra": 1.00
      }
    ],
    "alergenos": [
      {
        "id": "uuid-alergeno",
        "nombre": "Gluten"
      }
    ]
  }
}
```

Los productos sin diferentes tamaños tendrán un array de tamaños vacío.

La ausencia de alérgenos registrados no garantiza que un producto esté libre de alérgenos.

Para los productos con tamaños, el precio base corresponderá al tamaño disponible más económico y el backend mantendrá su coherencia con los precios de las variantes.

Modificación de la disponibilidad:

```http
PATCH /api/v1/productos/:id
```

```json
{
  "disponible": false
}
```

Las peticiones PATCH permitirán modificar únicamente los atributos enviados.

Si se envían los arrays de tamaños o alérgenos, se sustituirán las asociaciones existentes. Si no se incluyen, se conservarán las anteriores.

### 5.3. Menú diario

Creación de un menú:

```http
POST /api/v1/menus-diarios
```

```json
{
  "fecha": "2026-12-22",
  "precio": 16.90
}
```

El menú se creará inicialmente como borrador.

Añadir un plato:

```http
POST /api/v1/menus-diarios/:id/platos
```

```json
{
  "nombre": "Lentejas caseras",
  "tipo": "primero",
  "alergenos": [],
  "disponible": true
}
```

Publicar un menú:

```http
PATCH /api/v1/menus-diarios/:id
```

```json
{
  "publicado": true
}
```

Modificar la disponibilidad de un plato:

```http
PATCH /api/v1/menus-diarios/:id/platos/:platoId
```

```json
{
  "disponible": false
}
```

Respuesta al consultar el menú diario publicado:

```http
GET /api/v1/menus-diarios/hoy?idioma=es
```

```json
{
  "data": {
    "id": "uuid-menu",
    "fecha": "2026-12-22",
    "precio": 16.90,
    "publicado": true,
    "platos": [
      {
        "id": "uuid-plato-1",
        "nombre": "Lentejas caseras",
        "tipo": "primero",
        "disponible": true,
        "alergenos": []
      },
      {
        "id": "uuid-plato-2",
        "nombre": "Pollo asado",
        "tipo": "segundo",
        "disponible": false,
        "alergenos": []
      }
    ]
  }
}
```

El frontend se encargará de agrupar los platos según su tipo: primero, segundo o postre.

La fecha del menú se determinará según la zona horaria del restaurante.

Si no existe un menú publicado para ese día, la API devolverá un código 404.

### 5.4. Recursos auxiliares

Respuesta de tamaños:

```json
{
  "data": [
    {
      "id": "uuid-tamano",
      "nombre": "Montado",
      "precioExtra": 0.50
    }
  ]
}
```

Respuesta de alérgenos:

```json
{
  "data": [
    {
      "id": "uuid-alergeno",
      "nombre": "Gluten"
    }
  ]
}
```

Respuesta de idiomas:

```json
{
  "data": [
    {
      "codigo": "es",
      "nombre": "Español"
    },
    {
      "codigo": "en",
      "nombre": "English"
    }
  ]
}
```

### 5.5. Autenticación

Inicio de sesión:

```http
POST /api/v1/auth/login
```

```json
{
  "email": "admin@ejemplo.com",
  "password": "contrasena-de-ejemplo"
}
```

Respuesta:

```json
{
  "data": {
    "id": "uuid-usuario",
    "nombre": "Administrador",
    "email": "admin@ejemplo.com",
    "rol": "admin"
  }
}
```

El endpoint `/api/v1/auth/me` devolverá la información del usuario autenticado con la misma estructura.

El cierre de sesión no devolverá contenido.

El mecanismo concreto de autenticación y gestión de sesiones se definirá durante su implementación.

Las contraseñas y sus hashes nunca se incluirán en las respuestas.

### 5.6. Traducciones

Cuando el administrador cree o modifique un contenido en español, el backend solicitará su traducción mediante una API externa y almacenará el resultado en las tablas correspondientes.

Cuando un cliente cambie de idioma, el backend recuperará las traducciones almacenadas en PostgreSQL.

No será necesario solicitar una traducción externa cada vez que un cliente consulte la carta.

Si una traducción no está disponible, se mostrará temporalmente el contenido original en español.

## 6. Estructura general de las respuestas

Las respuestas exitosas que devuelvan información utilizarán una propiedad data.

Para un recurso individual:

```json
{
  "data": {
    "id": "uuid",
    "nombre": "Ejemplo"
  }
}
```

Para una colección:

```json
{
  "data": []
}
```

Las operaciones de creación devolverán el recurso creado y las operaciones de modificación devolverán el recurso actualizado.

Las operaciones de eliminación devolverán un código 204 sin cuerpo de respuesta.

## 7. Códigos de estado HTTP

| Código | Significado | Uso |
|---|---|---|
| 200 | OK | Consulta o modificación correcta. |
| 201 | Created | Creación correcta. |
| 204 | No Content | Eliminación o cierre de sesión correcto. |
| 400 | Bad Request | Datos incorrectos o incompletos. |
| 401 | Unauthorized | Usuario no autenticado. |
| 403 | Forbidden | Usuario sin permisos suficientes. |
| 404 | Not Found | Recurso inexistente. |
| 409 | Conflict | Datos duplicados o conflictos de integridad. |
| 500 | Internal Server Error | Error inesperado del servidor. |

## 8. Gestión de errores

Los errores tendrán una estructura común que permitirá al frontend identificar el problema y mostrar un mensaje comprensible.

Ejemplo:

```json
{
  "error": {
    "codigo": "CATEGORIA_DUPLICADA",
    "mensaje": "Ya existe una categoría con ese nombre."
  }
}
```

En este caso, el servidor devolverá el código HTTP 409.

Los errores internos del servidor o de la base de datos no se mostrarán directamente a los usuarios.

## 9. Validación de datos

Las validaciones se realizarán tanto en el frontend como en el backend.

El frontend permitirá detectar errores antes de enviar una petición, mientras que el backend será el responsable de garantizar la validez de los datos.

### Categorías

- El nombre será obligatorio.
- No se permitirán nombres duplicados.
- La descripción será opcional.

### Productos

- El nombre será obligatorio.
- El precio deberá ser superior a cero.
- La categoría deberá existir.
- La imagen y la descripción serán opcionales.
- Los tamaños y alérgenos asociados deberán existir.
- No se permitirán asociaciones duplicadas.
- La disponibilidad deberá ser un valor booleano.

### Menús diarios

- La fecha será obligatoria y válida.
- No podrán existir dos menús para la misma fecha.
- El precio deberá ser superior a cero.
- El menú deberá contener al menos un primero y un segundo para publicarse.

### Platos del menú

- El nombre será obligatorio.
- El menú asociado deberá existir.
- El tipo deberá ser primero, segundo o postre.
- El plato deberá pertenecer al menú indicado en la ruta.
- La disponibilidad deberá ser un valor booleano.

### Validaciones generales

- Los identificadores deberán tener un formato UUID válido.
- Los idiomas solicitados deberán estar disponibles en la aplicación.
- Los campos enviados deberán respetar los tipos de datos definidos.
- Las peticiones PATCH deberán contener al menos un atributo modificable.
- No se podrán modificar directamente los identificadores de los recursos.

## 10. Autenticación y permisos

Las operaciones de consulta pública no requerirán autenticación.

Todas las operaciones de administración estarán protegidas y requerirán que el usuario esté identificado y autorizado.

Las comprobaciones de permisos se realizarán siempre en el backend, independientemente de las restricciones existentes en la interfaz.

## 11. Conclusión

La definición de estos contratos permitirá desarrollar inicialmente el frontend mediante datos simulados.

Posteriormente, los datos simulados se sustituirán por peticiones HTTP mediante Axios, manteniendo las estructuras definidas y facilitando la integración con el backend.

Los contratos podrán evolucionar durante el desarrollo según las necesidades del proyecto.