# Definición de la idea del proyecto

## 1. Descripción de la aplicación

Mi proyecto consiste en desarrollar una aplicación web fullstack para el restaurante de mis padres.

La aplicación estará dividida en dos partes. Una parte pública destinada a los clientes del restaurante y una parte privada desde la que los administradores podrán gestionar el contenido de la aplicación.

Mi objetivo es desarrollar una aplicación que no sirva únicamente para completar las prácticas, sino que pueda utilizarse en un negocio real y seguir ampliándose en el futuro según las necesidades del restaurante.

## 2. Problemas que pretende resolver

Actualmente el restaurante dispone de una carta digital mediante un código QR, pero no cuenta con una página web propia.

El menú del día se escribe diariamente en una pizarra, se fotografía y se publica en redes sociales y en la carta digital.

Con esta aplicación pretendo resolver los siguientes problemas:

- Mejorar la presencia digital del restaurante.
- Facilitar la consulta de la carta y el menú del día.
- Simplificar la creación y publicación del menú diario.
- Centralizar la información del restaurante en una misma aplicación.
- Facilitar la actualización de platos, precios y otros contenidos.
- Facilitar el acceso a la información a clientes extranjeros mediante diferentes idiomas.

## 3. Usuarios objetivo

La aplicación estará destinada principalmente a dos tipos de usuarios.

### Clientes

Personas que quieran consultar la información del restaurante, tanto antes de acudir al establecimiento como una vez se encuentren en él mediante un código QR.

Podrán consultar la carta, los precios, el menú del día, los horarios, la ubicación y cambiar el idioma de la aplicación.

### Administradores

Personas encargadas de gestionar el restaurante.

Dispondrán de un panel de administración privado desde el que podrán gestionar los platos, las categorías, los precios, el menú del día y otros contenidos de la aplicación.

## 4. Funcionalidades principales

### Parte pública

- Página de inicio con información sobre el restaurante.
- Carta digital organizada por categorías.
- Consulta de platos, descripciones y precios.
- Buscador y filtros de platos.
- Consulta del menú del día.
- Información sobre horarios, ubicación y contacto.
- Selector de idioma, inicialmente español e inglés.
- Diseño responsive adaptado a diferentes dispositivos.

### Parte privada

- Sistema de autenticación para administradores.
- Panel de administración.
- Creación, consulta, modificación y eliminación de platos.
- Gestión de categorías y precios.
- Gestión de la disponibilidad de los platos.
- Creación, modificación y publicación del menú del día.
- Gestión de los contenidos del restaurante.

### Funcionalidades técnicas

- Desarrollo del frontend con React, TypeScript y Tailwind CSS.
- Desarrollo de una API REST propia con Node.js y Express.
- Comunicación entre el frontend y el backend mediante un cliente API tipado.
- Almacenamiento persistente de los datos mediante una base de datos.
- Gestión de usuarios y permisos de acceso.
- Validación de datos y gestión de errores.
- Despliegue de la aplicación.

## 5. Funcionalidades opcionales

Dependiendo del tiempo disponible y del progreso del proyecto, me gustaría incorporar algunas de las siguientes funcionalidades:

- Historial de menús publicados anteriormente.
- Reutilización de menús y platos de días anteriores.
- Traducción automática de los platos y del menú del día.
- Incorporación de idiomas adicionales.
- Generación de imágenes del menú del día para compartir en redes sociales.
- Sistema de solicitudes de reserva online.

## 6. Posibles mejoras futuras

Una vez finalizadas las prácticas, me gustaría continuar desarrollando la aplicación e incorporar nuevas funcionalidades según las necesidades reales del restaurante.

Algunas posibles ampliaciones serían:

- Sistema de pedidos online o integración con plataformas externas.
- Gestión de inventario y existencias.
- Sistema de gestión de comandas.
- Estadísticas relacionadas con la actividad del restaurante.
- Uso de inteligencia artificial para obtener los platos del menú a partir de una fotografía de la pizarra.

## 7. Organización y planificación del desarrollo

El desarrollo del proyecto se realizará durante tres semanas, unificando el trabajo de las prácticas 5 y 6 en una misma aplicación.

### Semana 1 - Frontend

- Definición de los requisitos de la aplicación.
- Organización del proyecto.
- Diseño de la arquitectura general.
- Definición inicial de los modelos de datos y usuarios.
- Diseño de la interfaz.
- Configuración del proyecto.
- Desarrollo de componentes reutilizables.
- Desarrollo de las páginas públicas.
- Desarrollo de la interfaz del panel de administración.
- Gestión del estado, hooks, contextos y rutas.
- Desarrollo de formularios.
- Internacionalización de la aplicación.
- Uso de datos simulados para comprobar las funcionalidades.

### Semana 2 - Backend

- Configuración de Node.js y Express.
- Desarrollo de la arquitectura por capas.
- Creación de la API REST.
- Implementación de las operaciones CRUD.
- Validación de datos y gestión de errores.
- Desarrollo del cliente API tipado.
- Comunicación entre el frontend y el backend.
- Pruebas de funcionamiento.

### Semana 3 - Base de datos

- Diseño definitivo del modelo de datos.
- Configuración de la base de datos.
- Conexión de la base de datos con el backend.
- Implementación de la persistencia de los datos.
- Implementación de la autenticación y gestión de usuarios.
- Gestión de permisos de acceso.
- Pruebas de integración.
- Despliegue y comprobación del funcionamiento de la aplicación.

La planificación de esta última semana se adaptará a los requisitos específicos del enunciado de la práctica 6.

## 8. Herramientas y metodología de trabajo

Para organizar el desarrollo utilizaré Kanban mediante GitHub Projects.

Crearé Issues para dividir el proyecto en tareas más pequeñas, que estarán clasificadas según su temática, prioridad, estado y semana de desarrollo.

Utilizaré Git y GitHub para gestionar el código y mantener un control de versiones del proyecto.

Cada tarea independiente se desarrollará en una rama diferente, creada a partir de una versión actualizada de la rama main. Una vez terminada y comprobada la tarea, utilizaré una Pull Request para incorporar los cambios a la rama principal.

También valoraré el uso de librerías y APIs externas cuando puedan facilitar el desarrollo de determinadas funcionalidades, siempre intentando comprender su funcionamiento y su integración con la aplicación.