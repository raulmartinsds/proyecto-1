# Formularios en React

## Formulario de inicio de sesión

El formulario de inicio de sesión está implementado en
PaginaLogin.tsx mediante componentes controlados de React.

### Gestión del estado

Se utiliza useState para almacenar:

- Usuario.
- Contraseña.
- Mensaje de error.

Los inputs reciben su valor mediante la propiedad value
y actualizan el estado mediante onChange.

### Envío del formulario

El evento onSubmit ejecuta la función manejarEnvio.
Se utiliza preventDefault() para evitar la recarga
de la página.

### Validaciones

Se comprueba que los campos obligatorios estén rellenados.
Si algún campo es incorrecto, se muestra un mensaje de
error y se detiene la ejecución mediante un retorno anticipado.

### Navegación

Se utiliza useNavigate para acceder al panel de
administración después de superar las validaciones.

### Autenticación

Actualmente el acceso es simulado.
La verificación de credenciales y la autorización
se implementarán posteriormente en el backend.

## Formulario de gestión de categorías

### Objetivo

Permitir a los administradores crear, editar y eliminar
categorías de la carta del restaurante.

### Campos

| Campo | Tipo | Obligatorio |
|---|---|---|
| Nombre en español | Texto | Sí |
| Nombre en inglés | Texto | No |
| Descripción | Texto | No |
| Sección | Selector | Sí |

### Gestión del estado

El formulario utiliza estados de React mediante useState
para controlar los campos introducidos por el usuario.

Se reutiliza el mismo formulario para la creación y edición
de categorías, utilizando el identificador de la categoría
para determinar la operación.

### Validaciones

- El nombre en español no puede estar vacío.
- Se eliminan los espacios al principio y al final.
- No se permiten nombres duplicados dentro de una misma sección.
- No se pueden eliminar categorías que contienen productos.
- Se solicita confirmación antes de eliminar una categoría.

### Experiencia de usuario

- Mensajes de error y confirmación de las operaciones.
- Carga de los datos existentes al editar.
- Limpieza de los campos al crear una nueva categoría.
- Desplazamiento automático al formulario al editar.
- Diseño adaptable a dispositivos móviles.

### Gestión de datos

Actualmente se utilizan datos simulados y estados locales.

Las operaciones se realizan mediante los métodos map,
filter, find y some de JavaScript.

Los cambios no son persistentes y se conectarán posteriormente
con la API REST.

Las validaciones también deberán implementarse en el backend.

## Formulario de gestión de productos

### Objetivo

Permitir a los administradores gestionar los productos de la carta,
sus precios, tamaños, alérgenos, traducciones y disponibilidad.

### Campos

| Campo | Tipo | Obligatorio |
|---|---|---|
| Nombre en español | Texto | Sí |
| Nombre en inglés | Texto | No |
| Descripción | Texto | No |
| Descripción en inglés | Texto | No |
| Categoría | Selector | Sí |
| Precio único | Número | Si no tiene tamaños |
| Tamaños | Selección múltiple | Si tiene tamaños |
| Precio por tamaño | Número | Si tiene tamaños |
| Precio extra | Número | No |
| Alérgenos | Selección múltiple | No |
| Disponibilidad | Booleano | Sí |

### Gestión del estado

Se utiliza useState para controlar los campos del formulario,
los productos existentes, el buscador y el filtro por categorías.

El mismo formulario se reutiliza para crear y editar productos.

Se utiliza una interfaz ProductoAdmin que amplía Producto
con el nombre y la descripción en inglés.

### Validaciones

- El nombre en español no puede estar vacío.
- La categoría seleccionada debe existir.
- No se permiten productos duplicados dentro de una categoría.
- Los precios deben ser números válidos y superiores a cero.
- Los precios extra no pueden ser negativos.
- Si el producto tiene tamaños, debe seleccionarse al menos uno.
- Se solicita confirmación antes de eliminar un producto.

### Gestión de precios y tamaños

Los productos pueden tener un precio único o diferentes tamaños
con precios independientes.

Cuando existen varios tamaños, se utiliza el precio mínimo
como precio base del producto.

### Experiencia de usuario

- Buscador de productos.
- Filtrado por categorías.
- Mensajes de error y confirmación.
- Desplazamiento automático al formulario de edición.
- Modificación de la disponibilidad sin eliminar productos.
- Diseño adaptable a dispositivos móviles.

### Gestión de datos

Actualmente las operaciones utilizan datos simulados y estados locales.

Los cambios no son persistentes ni se comparten todavía con la
parte pública de la aplicación.

Posteriormente se conectarán las operaciones con la API REST
y se realizarán también las validaciones en el servidor.