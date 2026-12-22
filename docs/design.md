# Diseño y arquitectura de la aplicación

## 1. Arquitectura general

La aplicación seguirá una arquitectura cliente-servidor,
separando el frontend, el backend y la base de datos.

- Frontend: React, TypeScript, Vite y Tailwind CSS.
- Backend: Node.js y Express con TypeScript.
- Base de datos: PostgreSQL alojado en Neon.
- Comunicación: API REST mediante Axios y JSON.

El frontend y el backend estarán separados en diferentes
carpetas dentro del mismo repositorio de GitHub.

Esta separación permitirá desarrollar, mantener y ampliar
las diferentes partes de la aplicación de forma independiente.

---

## 2. Organización del frontend

La estructura prevista del frontend será la siguiente:

```text
frontend/
└── src/
    ├── api/
    ├── assets/
    ├── components/
    │   ├── shared/
    │   ├── menu/
    │   ├── daily-menu/
    │   └── admin/
    ├── context/
    ├── hooks/
    ├── layouts/
    ├── mocks/
    ├── pages/
    │   ├── public/
    │   └── admin/
    ├── types/
    ├── utils/
    ├── App.tsx
    └── main.tsx
```

| Carpeta | Responsabilidad |
|---|---|
| `api/` | Comunicación con el backend. |
| `assets/` | Imágenes, logotipo y recursos visuales. |
| `components/` | Componentes reutilizables de React. |
| `context/` | Gestión del estado global. |
| `hooks/` | Hooks personalizados y lógica reutilizable. |
| `layouts/` | Estructuras comunes de las páginas. |
| `mocks/` | Datos simulados durante el desarrollo inicial. |
| `pages/` | Páginas públicas y de administración. |
| `types/` | Tipos e interfaces de TypeScript. |
| `utils/` | Funciones auxiliares. |

Las carpetas adicionales se crearán conforme sean necesarias
durante el desarrollo.

---

## 3. Componentes reutilizables

Los componentes se organizarán según su funcionalidad
para evitar la duplicación de código y facilitar
su mantenimiento.

### Componentes compartidos

- Cabecera.
- PiePagina.
- Boton.
- SelectorIdioma.
- IndicadorCarga.
- MensajeError.
- EstadoVacio.

### Componentes de la carta

- TarjetaPlato.
- FiltroCategorias.
- BuscadorPlatos.
- TablaBocadillos.
- PreciosSuplementos.
- ListaAlergenos.
- IndicadorDisponibilidad.

### Componentes del menú del día

- MenuDiario.
- SeccionMenu.
- PlatoMenu.
- PrecioMenu.

### Componentes de administración

- NavegacionAdmin.
- FormularioPlato.
- FormularioCategoria.
- FormularioMenuDiario.
- SelectorAlergenos.
- SelectorDisponibilidad.
- DialogoConfirmacion.

Los componentes recibirán información mediante props
tipadas con TypeScript.

Por ejemplo, se utilizará el mismo formulario para crear
y editar platos, modificando sus datos iniciales y la
función que ejecutará al guardarse.

El listado de componentes es orientativo y podrá adaptarse
durante el desarrollo.

---

## 4. Páginas, layouts y navegación

Se utilizará React Router para gestionar las diferentes
rutas de la aplicación.

### Páginas públicas

| Ruta | Página |
|---|---|
| `/` | PaginaInicio |
| `/carta` | PaginaCarta |
| `/menu-del-dia` | PaginaMenuDiario |
| `/contacto` | PaginaContacto |

### Páginas de administración

| Ruta | Página |
|---|---|
| `/admin/login` | PaginaLogin |
| `/admin` | PaginaAdministracion |
| `/admin/categorias` | PaginaGestionCategorias |
| `/admin/platos` | PaginaGestionPlatos |
| `/admin/menu-del-dia` | PaginaGestionMenuDiario |

También se implementará una página 404 para gestionar
las rutas inexistentes.

### Layouts

Se utilizarán dos layouts principales:

- `LayoutPublico`: contendrá la cabecera, el contenido
  de la página y el pie de página.
- `LayoutAdmin`: contendrá la navegación del panel
  y el contenido de administración.

Mediante el componente Outlet de React Router se mostrará
el contenido correspondiente a cada ruta.

Las rutas de administración estarán protegidas mediante
autenticación cuando se implemente el sistema de acceso.

La carta tendrá una única ruta y permitirá filtrar los
productos por categoría sin crear una página independiente
para cada una.

---

## 5. Gestión del estado

### Estado local

Se utilizará useState para gestionar información que
pertenece a un componente o a una página concreta.

Algunos ejemplos son:

- Texto del buscador.
- Categoría seleccionada.
- Campos de formularios.
- Menús desplegables.
- Ventanas de confirmación.
- Mensajes de validación.

### Estado global

Se utilizará Context API para compartir información
entre diferentes componentes de la aplicación.

Inicialmente se implementará un contexto para gestionar
el idioma seleccionado por el usuario.

Posteriormente se valorará un contexto para gestionar
la información de la sesión del administrador.

La autorización real se comprobará siempre en el backend.

### Datos del servidor

Los platos, categorías, precios, menús y alérgenos
procederán de la API REST.

React mantendrá temporalmente estos datos en su estado,
pero la API será la fuente de verdad de la información.

### Hooks

Se utilizarán los hooks exigidos en el enunciado:

- useState: gestión del estado local.
- useEffect: obtención de datos y sincronización.
- useMemo: cálculos derivados, como el filtrado de platos.
- useCallback: reutilización de referencias a funciones
  cuando esté justificado.

También se implementará al menos un hook personalizado
para reutilizar lógica de la aplicación.

---

## 6. Arquitectura del backend

El backend se desarrollará mediante Express y TypeScript,
siguiendo una arquitectura por capas.

La estructura prevista será:

```text
server/
├── config/
├── routes/
├── controllers/
├── services/
├── repositories/
├── lib/
└── types/
```

| Capa | Responsabilidad |
|---|---|
| `config/` | Configuración general del servidor. |
| `routes/` | Definir los endpoints de la API. |
| `controllers/` | Recibir peticiones y devolver respuestas HTTP. |
| `services/` | Aplicar las reglas de negocio. |
| `repositories/` | Realizar operaciones sobre la base de datos. |
| `lib/` | Gestionar la conexión con PostgreSQL. |
| `types/` | Definir tipos e interfaces del backend. |

La capa de repositorios permitirá separar las consultas SQL
de la lógica de negocio.

De esta manera, los servicios no necesitarán conocer
cómo se almacenan o recuperan los datos.

---

## 7. Comunicación entre frontend y backend

La comunicación se realizará mediante una API REST
utilizando peticiones HTTP y respuestas en formato JSON.

Se utilizará Axios como cliente HTTP principal.

Las peticiones se centralizarán dentro de `frontend/src/api/`,
organizando las operaciones según los recursos de la aplicación.

Se contempla la utilización de los siguientes métodos HTTP:

| Método | Finalidad |
|---|---|
| GET | Consultar información. |
| POST | Crear nuevos registros. |
| PATCH | Modificar registros existentes. |
| DELETE | Eliminar registros. |

También se gestionarán los estados de carga, éxito y error,
además de los códigos de respuesta HTTP correspondientes.

Los endpoints y las estructuras de las peticiones y
respuestas se definirán en el diseño de los contratos
de la API REST.

Se comprobará con el tutor si Axios puede sustituir a fetch
también en los ejercicios específicos de la práctica 6.

---

## 8. Estrategia de persistencia

### Primera fase: datos simulados

Durante el desarrollo inicial del frontend se utilizarán
datos simulados almacenados en la carpeta `mocks/`.

Los componentes accederán a estos datos mediante funciones
asíncronas que simularán el comportamiento de la futura API.

Esto permitirá desarrollar y comprobar la interfaz sin
necesidad de disponer todavía de un backend funcional.

### Segunda fase: persistencia real

Cuando estén disponibles el backend y la base de datos,
las funciones simuladas se sustituirán por peticiones
HTTP reales mediante Axios.

La persistencia se realizará mediante:

- PostgreSQL.
- Neon.
- Driver oficial @neondatabase/serverless.
- Consultas SQL parametrizadas.
- Capa de repositorios.

Drizzle ORM se incorporará en la fase final para aprender
las ventajas de utilizar un ORM tipado, después de haber
trabajado con SQL puro.

---

## 9. Internacionalización

La aplicación estará disponible inicialmente en español
e inglés.

Los textos estáticos de la interfaz se gestionarán
mediante diccionarios de traducciones y Context API.

Las traducciones de los contenidos dinámicos se almacenarán
de forma independiente mediante relaciones uno a muchos.

Esto facilitará la incorporación de nuevos idiomas
sin modificar la estructura de las entidades principales.

Se contempla utilizar una API externa de traducción
automática al publicar o modificar los contenidos.

El servicio concreto se seleccionará posteriormente.

---

## 10. Flujo de datos

### Consulta de información

1. El usuario accede a una página.
2. React solicita los datos mediante el cliente API.
3. Express recibe la petición.
4. El controlador comunica la operación al servicio.
5. El servicio utiliza el repositorio correspondiente.
6. El repositorio consulta PostgreSQL.
7. El backend devuelve una respuesta JSON.
8. React actualiza la interfaz.

### Modificación de información

1. El administrador modifica los datos en un formulario.
2. React realiza las validaciones iniciales.
3. El cliente API envía la petición al backend.
4. El backend comprueba los permisos y valida los datos.
5. El servicio aplica las reglas de negocio.
6. El repositorio modifica la información en PostgreSQL.
7. El backend confirma el resultado de la operación.
8. React vuelve a consultar los datos y actualiza la interfaz.

Si se produce un error, se mostrará un mensaje informativo
sin confirmar una operación que no se haya realizado.

---

## 11. Diagrama de arquitectura

```mermaid
flowchart TD
    U["Clientes"] --> P["Sección pública"]
    AD["Administradora"] --> A["Panel de administración"]

    subgraph FRONTEND["Frontend - React + TypeScript + Tailwind"]
        P --> R["React Router"]
        A --> R
        R --> L["Layouts y páginas"]
        L --> C["Componentes reutilizables"]
        L --> H["Hooks y estado local"]
        CT["Context API - Idioma"] --> L
        H --> API["Funciones del cliente API"]
    end

    API -->|Primera fase| M["Datos simulados"]
    API -->|Integración mediante Axios| RT

    subgraph BACKEND["Backend - Node.js + Express"]
        RT["Routes"] --> CON["Controllers"]
        CON --> S["Services"]
        S --> REP["Repositories"]
    end

    REP <-->|Driver de Neon y SQL| DB[("PostgreSQL - Neon")]
    S <-->|Traducciones previstas| EXT["API externa de traducción"]
```

---

## 12. Conclusión

La arquitectura diseñada busca mantener una separación
clara de responsabilidades y facilitar el desarrollo
progresivo de la aplicación.

Inicialmente se desarrollará el frontend mediante datos
simulados. Posteriormente se incorporarán el backend,
la persistencia, la autenticación y los servicios externos.

El diseño podrá evolucionar según las necesidades del
restaurante y los problemas encontrados durante el desarrollo.