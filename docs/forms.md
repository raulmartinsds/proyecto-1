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