# Gestión del estado global mediante Context API

## Objetivo

Implementar un sistema de internacionalización que permita consultar la
aplicación en español e inglés, compartiendo el idioma seleccionado
entre los diferentes componentes.

## Context API

Context API permite compartir información entre los componentes de React
sin necesidad de pasarla mediante props por todos los niveles de la
aplicación.

En este proyecto se utiliza para gestionar el idioma seleccionado
por el usuario.

## Estructura

| Archivo | Responsabilidad |
|---|---|
| `types/idiomas.ts` | Define los idiomas disponibles. |
| `context/IdiomaContext.tsx` | Define y crea el contexto. |
| `context/IdiomaProvider.tsx` | Gestiona el estado global del idioma. |
| `hooks/useIdioma.ts` | Facilita el acceso al contexto y las traducciones. |
| `i18n/traducciones.ts` | Contiene los diccionarios de textos estáticos. |
| `components/shared/SelectorIdioma.tsx` | Permite cambiar el idioma. |

## Funcionamiento

IdiomaProvider almacena el idioma seleccionado mediante useState
y proporciona su valor a los componentes de la aplicación.

Los componentes acceden al contexto mediante el hook personalizado
useIdioma, que también devuelve el diccionario correspondiente
al idioma seleccionado.

Cuando el usuario cambia el idioma, React actualiza los componentes
que consumen el contexto.

## Persistencia

Se utiliza localStorage para guardar la preferencia del usuario
y recuperarla al volver a acceder a la aplicación.

El idioma predeterminado es el español.

## Traducciones estáticas y dinámicas

Los textos estáticos de la interfaz se gestionan mediante diccionarios.

Durante el desarrollo del frontend, las traducciones de categorías,
productos, platos del menú y alérgenos se simulan mediante mocks.

Si no existe una traducción, se conserva el contenido original en español.

Posteriormente, el backend obtendrá las traducciones mediante una API
externa y las almacenará en PostgreSQL, evitando traducir nuevamente
el mismo contenido en cada consulta.

## Ventajas

- Centralización de la gestión del idioma.
- Reutilización de lógica mediante hooks personalizados.
- Actualización automática de los componentes.
- Facilidad para incorporar nuevos idiomas.
- Conservación de la preferencia del usuario.