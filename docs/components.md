# Componentes reutilizables

La aplicación utiliza componentes reutilizables de React para evitar la duplicación de código y facilitar su mantenimiento.

Los componentes se organizan según su responsabilidad.

## Componentes compartidos

| Componente | Responsabilidad |
|---|---|
| Cabecera | Mostrar el nombre del restaurante y la navegación pública. |
| PiePagina | Mostrar el contenido inferior de las páginas públicas. |
| Boton | Proporcionar un botón reutilizable con diferentes comportamientos. |

## Componentes de administración

| Componente | Responsabilidad |
|---|---|
| NavegacionAdmin | Permitir la navegación entre las páginas del panel de administración. |

## Props tipadas

Se utiliza TypeScript para definir las propiedades que pueden recibir los componentes.

Por ejemplo, el componente Boton utiliza la interfaz PropsBoton:

| Prop | Tipo | Obligatoria |
|---|---|---|
| texto | string | Sí |
| onClick | () => void | No |
| tipo | button, submit o reset | No |
| deshabilitado | boolean | No |

Esto permite reutilizar un mismo componente en diferentes partes de la aplicación con distintos comportamientos.

## Estilos y adaptación responsive

Los estilos se aplican mediante Tailwind CSS.

Se utiliza un enfoque mobile-first para adaptar los componentes a diferentes tamaños de pantalla.

## Ampliaciones

Se incorporarán nuevos componentes reutilizables conforme avance el desarrollo de las funcionalidades.