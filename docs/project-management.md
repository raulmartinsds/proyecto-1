# Gestión del proyecto

## 1. Metodología elegida

Para el desarrollo de El Rincón de José y Paula se ha elegido Kanban como metodología de gestión del proyecto.

Al tratarse de un proyecto individual que combina el aprendizaje de nuevas tecnologías con el desarrollo de una aplicación real, Kanban permite organizar el trabajo de forma visual y flexible, adaptando la planificación a las dificultades y necesidades que puedan surgir durante el desarrollo.

A diferencia de Scrum, no se establecen sprints cerrados, sino que se mantiene un flujo continuo de trabajo en el que las tareas avanzan conforme se completan y verifican.

---

## 2. Herramienta de gestión

Se utiliza GitHub Projects como alternativa a Trello, previa consulta con el tutor.

Esta herramienta permite centralizar la gestión del proyecto y el control de versiones dentro de GitHub, relacionando directamente las tareas con el repositorio, las Issues y las Pull Requests.

**[Tablero del proyecto — El Rincón](https://github.com/users/raulmartinsds/projects/1)**

---

## 3. Organización del tablero Kanban

El tablero está dividido en cinco columnas que representan los diferentes estados por los que pasa una tarea durante su desarrollo.

| Columna | Descripción |
|---------|-------------|
| Backlog | Tareas identificadas que todavía no están preparadas para comenzar. |
| Todo | Tareas seleccionadas y preparadas para su desarrollo. |
| In Progress | Tareas en las que se está trabajando actualmente. |
| Review | Tareas pendientes de revisión y comprobación. |
| Done | Tareas completadas y verificadas. |

### Límites WIP

Se han establecido límites de trabajo en curso (Work In Progress) para evitar la acumulación de tareas sin finalizar.

| Columna | Límite WIP |
|---------|:----------:|
| In Progress | 3 |
| Review | 5 |

Aunque el desarrollo es individual y se prioriza trabajar en una tarea cada vez, estos límites permiten mantener un flujo de trabajo organizado y evitar que se acumulen tareas pendientes de revisión.

---

## 4. Organización de las tareas

El proyecto cuenta inicialmente con 27 Issues principales y 9 sub-issues, formando un total de 36 tareas registradas.

### Issues

Cada Issue representa una tarea o funcionalidad concreta del proyecto. Su descripción incluye:

- **Objetivo:** qué se pretende conseguir.
- **Subtareas:** acciones necesarias para completar la tarea.
- **Criterios de aceptación:** condiciones que deben cumplirse para considerar la tarea terminada.

### Sub-issues

Las tareas de mayor tamaño se dividen en sub-issues para facilitar su desarrollo y seguimiento.

Por ejemplo, el desarrollo de la sección pública se divide en las siguientes tareas:

- Página de inicio.
- Carta digital.
- Menú del día.
- Información y contacto.

Esta división permite trabajar y comprobar cada funcionalidad de manera independiente.

### Etiquetas y responsables

Se utilizan etiquetas para clasificar las tareas según su naturaleza y facilitar su identificación dentro del proyecto.

Cada tarea tiene un responsable asignado, lo que permite identificar quién se encarga de su desarrollo, aunque actualmente el proyecto se realiza de forma individual.

---

## 5. Planificación del desarrollo

La planificación se organiza mediante milestones de GitHub, agrupando las tareas según las diferentes fases del proyecto.

| Milestone | Objetivo |
|-----------|----------|
| Preparación | Investigación, definición de la idea y organización inicial. |
| Semana 1 - Frontend | Análisis de necesidades, diseño y desarrollo de la interfaz. |
| Semana 2 - Backend y base de datos | Implementación de la API REST y persistencia de datos con PostgreSQL y Neon. |
| Semana 3 - Integración y despliegue | Comunicación entre frontend y backend, pruebas, despliegue y documentación final. |

La distribución temporal es orientativa y podrá modificarse en función del progreso, las dificultades técnicas y las necesidades del proyecto.

Los milestones sirven como referencia para la planificación, pero no representan sprints cerrados.

---

## 6. Flujo de trabajo

El desarrollo sigue un flujo de trabajo que combina Kanban con el control de versiones mediante Git y GitHub.

1. Identificar y registrar las tareas mediante Issues.
2. Seleccionar una tarea del Backlog y trasladarla a Todo.
3. Mover la tarea a In Progress cuando comienza su desarrollo.
4. Crear una rama de Git cuando sea necesario realizar cambios en el repositorio.
5. Desarrollar la tarea y comprobar progresivamente sus subtareas.
6. Registrar los cambios mediante commits descriptivos.
7. Trasladar la tarea a Review y verificar sus criterios de aceptación.
8. Integrar los cambios en la rama main mediante una Pull Request cuando corresponda.
9. Cerrar la Issue y trasladarla a Done.

### Gestión de ramas

La rama `main` representa la versión principal del proyecto.

Para desarrollar cambios de forma independiente se utilizan ramas específicas relacionadas con las tareas que se están realizando.

Algunos ejemplos de ramas utilizadas durante la preparación del proyecto son:

| Rama | Finalidad |
|------|-----------|
| `docs/agile` | Documentación sobre metodologías ágiles. |
| `docs/idea` | Documentación de la idea del proyecto. |
| `setup/project-setup` | Configuración inicial del entorno de desarrollo. |

Esta organización permite realizar modificaciones y comprobar su funcionamiento antes de incorporarlas a la rama principal.

---

## 7. Seguimiento y adaptación

El tablero se actualiza durante todo el desarrollo para reflejar el estado real de las tareas.

Las subtareas se marcan conforme se completan y las Issues no se consideran terminadas hasta comprobar sus criterios de aceptación.

Si durante el desarrollo aparecen nuevas necesidades, dificultades técnicas o cambios en los requisitos, se revisará la planificación y se actualizarán las tareas correspondientes.

De esta manera, GitHub Projects funciona como una herramienta de seguimiento continuo y no únicamente como una planificación inicial del proyecto.