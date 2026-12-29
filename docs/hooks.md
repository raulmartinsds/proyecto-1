# Hooks de React y lógica reutilizable

## Objetivo

Utilizar los hooks de React para gestionar el estado,
los efectos secundarios y la lógica reutilizable de la aplicación.

## useState

Permite almacenar y actualizar el estado de los componentes.

Se utiliza principalmente para:

- Gestionar los formularios de administración.
- Controlar los buscadores y filtros.
- Gestionar los mensajes de error y confirmación.
- Controlar el idioma activo.
- Gestionar los productos, categorías y menús diarios.

Cuando se actualiza el estado, React vuelve a renderizar
el componente para reflejar los cambios.

## useEffect

Permite ejecutar efectos secundarios asociados al ciclo
de vida de los componentes y a sus dependencias.

Se utiliza para:

- Gestionar el desplazamiento al navegar entre páginas.
- Desplazarse hasta una categoría concreta de la carta.
- Desplazarse automáticamente hacia los mensajes de error.
- Guardar los platos recordados en localStorage.

El array de dependencias permite controlar cuándo
se vuelve a ejecutar el efecto.

## useMemo

Permite memorizar el resultado de un cálculo entre renderizados
mientras no cambien sus dependencias.

Se utiliza en PaginaCarta.tsx para:

- Obtener las categorías según el idioma.
- Obtener los productos según el idioma.
- Filtrar los productos mediante el buscador.
- Filtrar las categorías según la sección activa.

También se utiliza en IdiomaProvider.tsx para memorizar
el objeto que contiene el valor del contexto.

Su objetivo es evitar cálculos y cambios de referencia
innecesarios.

## useCallback

Permite mantener estable la referencia de una función
entre renderizados mientras no cambien sus dependencias.

Se utiliza en IdiomaProvider.tsx para memorizar
la función cambiarIdioma.

Esta función actualiza el idioma activo y almacena
la preferencia del usuario en localStorage.

## useContext

Permite acceder a la información proporcionada
por un contexto de React.

Se utiliza para compartir el idioma activo y la función
que permite modificarlo entre los diferentes componentes
de la aplicación.

## useRef

Permite mantener una referencia a un valor o a un
elemento del DOM entre renderizados.

Se utiliza en PaginaGestionMenuDiario.tsx para localizar
el elemento HTML que contiene el mensaje de error.

Junto con useEffect y scrollIntoView permite desplazar
automáticamente la pantalla hacia dicho mensaje.

## Hook personalizado: useIdioma

El hook personalizado useIdioma está implementado en
src/hooks/useIdioma.ts.

Su objetivo es centralizar el acceso al contexto
de idiomas y a los textos traducidos.

El hook devuelve:

- El idioma activo.
- La función cambiarIdioma.
- Los textos correspondientes al idioma seleccionado.

Esto evita repetir la lógica de acceso al contexto
y a las traducciones en cada componente.

También comprueba que se utiliza dentro de IdiomaProvider.

## Detección automática del idioma

El idioma inicial de la aplicación se determina
siguiendo el siguiente orden:

1. Preferencia guardada en localStorage.
2. Idioma del navegador mediante navigator.language.
3. Español como idioma predeterminado.

Si el idioma del navegador corresponde a una variante
del inglés, la aplicación selecciona el inglés.

En caso contrario, utiliza el español.

La elección manual del usuario tiene prioridad sobre
el idioma del navegador.

## Conclusión

Los hooks permiten organizar la lógica de los componentes,
gestionar el estado y reutilizar funcionalidades.

Su utilización responde a necesidades concretas de la
aplicación, evitando introducir hooks sin una finalidad
justificada.