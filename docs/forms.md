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

## Formulario de gestión del menú del día

### Objetivo

Permitir a los administradores crear, editar, guardar y publicar
el menú del día del restaurante mediante diferentes métodos.

### Métodos de creación

- Creación manual mediante un formulario.
- Subida directa de una fotografía del menú.
- Extracción simulada de información mediante inteligencia artificial.

La extracción mediante inteligencia artificial permite comprobar
el flujo de revisión y edición de los datos antes de publicar.
El reconocimiento real de imágenes se implementará posteriormente.

### Campos

| Campo | Tipo | Obligatorio |
|---|---|---|
| Fecha | Fecha automática | Sí |
| Precio | Número | Para publicar un menú manual |
| Nombre del plato | Texto | Sí |
| Nombre en inglés | Texto | No |
| Tipo de plato | Primero, segundo o postre | Sí |
| Alérgenos | Selección múltiple | No |
| Fotografía | Archivo | En los métodos de imagen e IA |

### Gestión del estado

Se utiliza useState para controlar los campos del formulario,
los platos, los menús, las imágenes y los mensajes de error
y confirmación.

Los platos se gestionan mediante arrays de objetos.

Se utilizan los métodos map, filter, find y some para modificar,
eliminar, localizar y validar los elementos.

### Validaciones

- El precio introducido debe ser un número válido y positivo.
- Los platos sin nombre se descartan al guardar el borrador.
- Se permite guardar borradores incompletos.
- Para publicar un menú manual debe existir un precio válido.
- El menú manual debe contener al menos un primer plato
  y un segundo plato disponibles.
- Las imágenes deben tener formato JPG, PNG o WebP.
- El tamaño máximo de las imágenes es de 5 MB.
- Se solicita confirmación antes de publicar, retirar
  una publicación o eliminar un borrador.

### Gestión de imágenes

Se utiliza FileReader para leer los archivos seleccionados
y generar una vista previa de la fotografía.

Actualmente las imágenes se mantienen en el estado local
del componente.

El almacenamiento definitivo se implementará posteriormente
en el backend.

### Estados del menú

El menú del día puede encontrarse en tres estados:

- Sin crear.
- Borrador.
- Publicado.

Un menú publicado puede retirarse y volver al estado de borrador.

La publicación requiere una confirmación expresa del administrador.

### Autocompletado de platos

Se ofrecen sugerencias de platos utilizados anteriormente
a partir de dos caracteres introducidos.

Las sugerencias se filtran según el tipo de plato y se muestran
hasta cinco coincidencias.

La búsqueda no distingue entre mayúsculas, minúsculas o tildes.

Al seleccionar una sugerencia se recupera el nombre del plato
y su traducción, si está disponible.

Los platos se recuerdan al guardar el borrador y se almacenan
mediante localStorage.

Los alérgenos deben revisarse manualmente.

### Historial de menús

El historial se encuentra en una vista independiente
de la gestión del menú actual.

Se muestran los menús correspondientes a los diez días anteriores,
ordenados del más reciente al más antiguo.

Actualmente se realiza un filtrado de los datos simulados.
La conservación y eliminación definitiva de los menús antiguos
se implementará posteriormente en el backend.

### Experiencia de usuario

- Diseño adaptable a dispositivos móviles.
- Mensajes de error y confirmación.
- Desplazamiento automático hacia los mensajes de error
  mediante useRef, useEffect y scrollIntoView.
- Vista previa de las fotografías.
- Edición de borradores existentes.
- Autocompletado de platos anteriores.
- Separación entre la gestión del menú actual y el historial.

### Gestión de datos y limitaciones

Actualmente se utilizan datos simulados y estados locales de React.

Los menús creados o modificados no son persistentes y no se
sincronizan con el panel principal ni con la página pública.

El autocompletado utiliza localStorage como almacenamiento
provisional en el navegador.

La persistencia de los menús, la publicación real, el historial,
el almacenamiento de imágenes y la integración de inteligencia
artificial se implementarán posteriormente mediante el backend.

Las validaciones del frontend deberán complementarse con
validaciones en el servidor.