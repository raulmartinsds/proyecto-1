![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

# 🍽️ El Rincón de José y Paula

> Digitalización de la carta, el menú del día y la gestión del restaurante.

Aplicación web fullstack desarrollada para el restaurante El Rincón de José y Paula, con el objetivo de facilitar la consulta de su oferta gastronómica y permitir su actualización mediante un panel de administración.

El proyecto integra las prácticas 5 y 6, centradas en el desarrollo de aplicaciones fullstack y la persistencia de datos mediante bases de datos relacionales.

| Información | Estado |
|-------------|--------|
| Desarrollo | En progreso |
| Despliegue frontend | Pendiente |
| Despliegue backend | Pendiente |

---

## Características previstas

### Sección pública

- Página de inicio del restaurante.
- Carta digital organizada por categorías.
- Consulta del menú del día.
- Información sobre precios y alérgenos.
- Información y contacto del restaurante.
- Disponibilidad en español e inglés.
- Diseño responsive.

### Panel de administración

- Acceso mediante inicio de sesión.
- Gestión de categorías y platos.
- Gestión de precios y alérgenos.
- Gestión del menú del día.
- Gestión del contenido en ambos idiomas.

---

## Tecnologías

### Frontend

| Tecnología | Uso |
|------------|-----|
| HTML5 | Estructura semántica de la aplicación. |
| CSS | Estilos y personalización visual. |
| React | Desarrollo de interfaces mediante componentes reutilizables. |
| TypeScript | Tipado estático y detección de errores. |
| Tailwind CSS | Diseño y estilos mediante clases de utilidad. |
| Vite | Entorno de desarrollo y compilación. |
| React Router | Navegación entre las páginas de la aplicación. |

### Backend y base de datos

Tecnologías previstas, pendientes de implementación.

| Tecnología | Uso |
|------------|-----|
| Node.js | Entorno de ejecución del servidor. |
| Express | Desarrollo de la API REST. |
| TypeScript | Tipado del código del servidor. |
| PostgreSQL | Base de datos relacional. |
| Neon | Alojamiento serverless de PostgreSQL. |
| Drizzle ORM | Acceso tipado a la base de datos en la fase final. |

### Herramientas auxiliares

| Herramienta | Uso |
|-------------|-----|
| Git | Control de versiones. |
| GitHub | Alojamiento del repositorio. |
| GitHub Projects | Planificación y seguimiento de tareas mediante Kanban. |
| npm | Gestión de dependencias. |
| ESLint | Análisis estático del código. |
| Visual Studio Code | Entorno de desarrollo. |

---

## Estructura del proyecto

```text
proyecto-1/
├── frontend/
│   ├── public/             # Recursos estáticos
│   ├── src/
│   │   ├── api/            # Comunicación con la API
│   │   ├── assets/         # Recursos de la aplicación
│   │   ├── components/     # Componentes reutilizables
│   │   ├── context/        # Estado compartido
│   │   ├── hooks/          # Hooks personalizados
│   │   ├── pages/          # Páginas de la aplicación
│   │   ├── types/          # Tipos e interfaces
│   │   ├── utils/          # Funciones auxiliares
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── config/             # Configuración del servidor
│   ├── controllers/        # Gestión de peticiones y respuestas
│   ├── routes/             # Rutas de la API REST
│   └── services/           # Lógica de negocio
├── docs/
│   ├── agile.md
│   └── idea.md
├── .gitignore
└── README.md
```

---

## Descargar y ejecutar

### Requisitos previos

- Git
- Node.js
- npm

### Clonar el repositorio

```bash
git clone https://github.com/raulmartinsds/proyecto-1.git
cd proyecto-1
```

### Ejecutar el frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible normalmente en `http://localhost:5173`.

### Compilar el frontend

Desde el directorio `frontend/`:

```bash
npm run build
```

La ejecución del backend se documentará cuando esté implementado.

---

## Gestión del proyecto

El desarrollo se organiza mediante la metodología Kanban, utilizando GitHub Projects para planificar las tareas y realizar un seguimiento del progreso.

**[Tablero Kanban — El Rincón](https://github.com/users/raulmartinsds/projects/1)**

El proyecto se divide en tres fases principales:

| Fase | Objetivo |
|------|----------|
| Semana 1 | Diseño y desarrollo del frontend. |
| Semana 2 | Desarrollo del backend y base de datos. |
| Semana 3 | Integración, pruebas, despliegue y documentación final. |

---

## Documentación

| Documento | Contenido |
|-----------|-----------|
| [Metodologías ágiles](docs/agile.md) | Investigación sobre Agile, Scrum y Kanban. |
| [Definición de la idea](docs/idea.md) | Objetivos, necesidades y alcance del proyecto. |
| [Gestión del proyecto](docs/project-management.md) | Organización del tablero Kanban, planificación y flujo de trabajo. |
| [Análisis de necesidades](docs/necesidades-restaurante.md) | Requisitos funcionales y necesidades reales del restaurante. |
| [Diseño y arquitectura](docs/design.md) | Arquitectura, componentes, navegación y flujo de datos de la aplicación. |
| [Diseño del modelo de datos](docs/modelo-datos.md) | Diseño del modelo entidad-relación y modelo relacional. | 
| [Contratos de la API REST](docs/contratos-api.md) | Endpoints, métodos HTTP, estructuras de datos, validaciones y permisos. |
| [Componentes reutilizables](docs/components.md) | Componentes comunes y props tipadas. |
| [Navegación y rutas](docs/routing.md) | Configuración de React Router y layouts. |
| [Context API](docs/context.md) | Gestión del estado global e internacionalización. |

---

## Despliegue

Pendiente de implementación.

---
