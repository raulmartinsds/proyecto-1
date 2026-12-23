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