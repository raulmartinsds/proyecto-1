# Navegación y rutas

La navegación de la aplicación se gestiona mediante React Router.

BrowserRouter se configura en main.tsx, mientras que las rutas se definen en App.tsx mediante Routes y Route.

## Rutas públicas

| Ruta | Componente |
|---|---|
| / | PaginaInicio |
| /carta | PaginaCarta |
| /menu-del-dia | PaginaMenuDiario |
| /contacto | PaginaContacto |

## Rutas de administración

| Ruta | Componente |
|---|---|
| /admin | PaginaAdministracion |
| /admin/login | PaginaLogin |
| /admin/categorias | PaginaGestionCategorias |
| /admin/platos | PaginaGestionPlatos |
| /admin/menu-del-dia | PaginaGestionMenuDiario |

## Layouts

Se utilizan rutas anidadas para compartir estructuras entre diferentes páginas.

LayoutPublico contiene la cabecera, el contenido de la página y el pie de página.

LayoutAdmin contiene la navegación administrativa y el contenido de la página correspondiente.

Ambos utilizan Outlet para mostrar el componente asociado a la ruta hija.

La página de inicio de sesión no utiliza el layout de administración.

## Navegación

Se utilizan Link y NavLink para navegar entre páginas sin recargar completamente la aplicación.

NavLink permite identificar también la ruta activa.

## Página 404

Se utiliza una ruta comodín (*) para mostrar Pagina404 cuando el usuario accede a una dirección inexistente.

## Autenticación

Actualmente las rutas de administración son accesibles de forma provisional.

Posteriormente se protegerán mediante el sistema de autenticación y autorización.