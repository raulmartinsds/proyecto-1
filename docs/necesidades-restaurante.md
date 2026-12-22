# Análisis de las necesidades del restaurante

## 1. Contexto del negocio

El Rincón de José y Paula es un bar-restaurante familiar
situado en Madrid, orientado a la comida casera y tradicional.

Actualmente dispone de una carta digital accesible mediante
un código QR y publica diariamente el menú del día mediante
fotografías de una pizarra en redes sociales.

El objetivo de la aplicación es centralizar la información
del restaurante y facilitar tanto su consulta por parte de
los clientes como su gestión por parte de los responsables.

## 2. Carta habitual

La carta habitual del restaurante es relativamente fija.
Normalmente solo se modifica cuando cambian los precios,
se incorporan nuevos productos o se eliminan los existentes.

La carta digital estará centrada en la comida y no incluirá
una sección específica de bebidas.

### Categorías

Inicialmente se han identificado las siguientes categorías:

- Bocadillos, montados y pulgas.
- Raciones.
- Platos combinados.
- Sartenadas.
- Carnes.
- Desayunos.

El listado definitivo se establecerá después de revisar
la carta actual del restaurante.

Las categorías podrán gestionarse desde el panel de
administración sin necesidad de modificar el código.

### Información de los productos

| Atributo | Requisito |
|---|---|
| Nombre | Obligatorio |
| Descripción | Opcional |
| Categoría | Obligatorio |
| Precio | Obligatorio |
| Tamaño | Cuando corresponda |
| Ingredientes adicionales | Cuando corresponda |
| Alérgenos | Información verificada por el restaurante |
| Disponibilidad | Disponible o agotado |
| Fotografía | Opcional |
| Traducciones | Español e inglés inicialmente |

Los precios mostrados incluirán el IVA.

Los atributos anteriores representan los requisitos
funcionales de los productos, no la estructura definitiva
de las tablas de la base de datos.

### Tamaños de los bocadillos

Los bocadillos pueden estar disponibles en tres formatos:

| Formato | Tamaño | Suplemento por ingrediente extra |
|---|---|---:|
| Pulga | Pequeño | 0,50 € |
| Montado | Mediano | 0,50 € |
| Bocadillo | Grande | 1,00 € |

No todos los productos estarán necesariamente disponibles
en los tres formatos. Algunos bocadillos especiales solo
se ofrecen en tamaño grande.

Cada formato podrá tener su propio precio.

Los ingredientes adicionales suelen ser comunes a los
diferentes bocadillos, aunque queda pendiente confirmarlo.

Las raciones tienen un único formato. No existen medias
raciones.

### Suplementos para llevar

- Los bocadillos, montados y pulgas no tienen suplemento
  por llevar.
- Cada recipiente utilizado para llevar comida tiene un
  coste adicional de 0,50 €.
- Las bolsas tienen un coste adicional pendiente de confirmar.

Estos suplementos se mostrarán como información de la carta.
No se desarrollará un sistema de pedidos online inicialmente.

### Desayunos

La carta digital incluirá una categoría específica de
desayunos, donde se mostrarán los productos individuales
y las diferentes ofertas disponibles.

Las ofertas de desayuno consisten en combinaciones fijas
de productos de comida y bebida con un precio establecido.

Los productos incluidos en una oferta no se pueden
sustituir por otros manteniendo el precio de dicha oferta.
En caso de modificar la combinación, los productos
se cobrarán individualmente.

Cada oferta tendrá su propio nombre, descripción,
precio, disponibilidad, traducciones e información
sobre alérgenos.

Aunque la aplicación no incluirá una carta general
de bebidas, sí mostrará aquellas que formen parte
de las ofertas de desayuno.

El listado definitivo de desayunos se establecerá
después de revisar la carta actual del restaurante.

## 3. Menú del día

El menú del día se ofrece todos los días y se prepara
habitualmente durante la misma mañana, aunque su contenido
puede planificarse el día anterior.

Se gestionará de forma independiente de la carta habitual.

### Composición

El menú incluye:

- Un primer plato a elegir.
- Un segundo plato a elegir.
- Postre o café.
- Una bebida.
- Pan.

Normalmente se ofrecen entre cuatro y seis primeros y
segundos platos, aunque su cantidad puede variar diariamente.

Los postres también pueden variar.

### Precios habituales

| Día | Precio |
|---|---:|
| De lunes a viernes | 16,90 € |
| Fines de semana y festivos | 22,90 € |

El precio podrá modificarse desde el panel de administración
cuando sea necesario.

### Gestión del menú

El administrador podrá:

- Crear el menú del día.
- Añadir y eliminar platos.
- Establecer su precio.
- Publicar el menú.
- Modificar el menú después de su publicación.
- Marcar platos como agotados.
- Gestionar la información sobre alérgenos.

No será necesario que los platos del menú del día
existan previamente en la carta habitual.

## 4. Panel de administración

El panel estará orientado principalmente a facilitar
la gestión diaria del restaurante.

La usuaria principal será mi madre, que utilizará
la aplicación principalmente desde su teléfono móvil.

Por este motivo, el panel deberá ser sencillo, intuitivo
y estar adaptado especialmente a dispositivos móviles.

El acceso se realizará mediante una ruta privada de
administración, como /admin, protegida mediante un
sistema de autenticación.

Inicialmente se contempla una única cuenta de administración.

### Funcionalidades principales

- Crear, editar y publicar el menú del día.
- Modificar un menú después de publicarlo.
- Marcar platos como agotados o disponibles.
- Gestionar los productos de la carta.
- Gestionar las categorías.
- Actualizar los precios.
- Gestionar los alérgenos.
- Gestionar las traducciones.

La pantalla principal del panel dará prioridad a la
gestión del menú del día, ya que será la funcionalidad
utilizada con mayor frecuencia.

## 5. Alérgenos

La aplicación permitirá mostrar información sobre los
alérgenos presentes tanto en los platos de la carta
como en los del menú del día.

Actualmente el restaurante dispone de información
sobre alérgenos en su carta digital.

Queda pendiente revisar dicha información y comprobar
su exactitud con los responsables del restaurante.

La información publicada deberá estar verificada.
No se asignarán alérgenos automáticamente a partir
del nombre o descripción de un plato.

## 6. Internacionalización

La aplicación estará disponible inicialmente en
español e inglés.

Los clientes podrán seleccionar el idioma desde
la interfaz pública.

Los textos estáticos de la interfaz se gestionarán
mediante diccionarios de traducciones y Context API.

Para los contenidos dinámicos se plantea utilizar
entidades de traducción independientes relacionadas
con las entidades principales mediante relaciones
uno a muchos (1:N).

Este planteamiento facilitará la incorporación de
nuevos idiomas sin modificar la estructura de cada
producto.

Debido a que la persona encargada de publicar el menú
no habla inglés, se pretende utilizar un servicio
externo de traducción automática.

Las traducciones se generarán al publicar o modificar
los contenidos y se almacenarán para evitar realizar
traducciones cada vez que un cliente consulte la carta.

El servicio de traducción todavía no ha sido seleccionado.

## 7. Información pública

Los clientes podrán consultar:

- Información general del restaurante.
- Carta habitual.
- Menú del día.
- Precios y alérgenos.
- Horarios.
- Dirección y ubicación.
- Información de contacto.
- Redes sociales.

Instagram del restaurante:
https://www.instagram.com/elrincon_dejose/

La carta estará disponible mediante un código QR que
podrá sustituir al utilizado actualmente.

## 8. Diseño e identidad visual

Se pretende desarrollar una interfaz moderna, sencilla
y acogedora que represente la identidad de un
bar-restaurante familiar de comida casera.

Se utilizarán fotografías reales del establecimiento
y de sus platos cuando estén disponibles.

El restaurante no dispone actualmente de un logotipo
propio, por lo que se valorará diseñar uno.

Se han planteado diferentes paletas de colores, siendo
el azul petróleo uno de los candidatos por su relación
con los uniformes actuales del restaurante.

La elección de colores, tipografías y logotipo queda
pendiente de consultar con los responsables del negocio.

En el futuro también se contempla diseñar una carta
física que mantenga la misma identidad visual que
la aplicación.

## 9. Funcionalidades opcionales y futuras

### Opcionales

- Incorporación de idiomas adicionales.
- Generación de imágenes del menú para redes sociales.
- Historial de menús publicados.
- Solicitudes de reserva online, como última prioridad.

### Futuras

- Pedidos online.
- Gestión de inventario.
- Gestión de comandas.
- Estadísticas.
- Gestión económica interna del restaurante.
- Integración con otros sistemas de gestión.

Estas funcionalidades no forman parte del alcance
prioritario de las prácticas actuales.

## 10. Información pendiente de confirmar

- [ ] Obtener y revisar la carta digital actual.
- [ ] Confirmar todas las categorías existentes.
- [ ] Revisar los productos y sus precios reales.
- [ ] Confirmar los ingredientes adicionales disponibles.
- [ ] Confirmar el precio de las bolsas para llevar.
- [ ] Revisar ejemplos reales del menú diario.
- [ ] Verificar la información de alérgenos.
- [ ] Recopilar horarios, dirección y datos de contacto.
- [ ] Obtener fotografías del restaurante y sus platos.
- [ ] Consultar las preferencias de diseño con los responsables.
- [ ] Validar los requisitos del proyecto con los responsables.

## 11. Conclusión

El análisis realizado permite establecer una primera
definición de los requisitos funcionales de la aplicación.

Esta información servirá como base para diseñar la
arquitectura, el modelo de datos, los contratos de la API
REST y la interfaz de usuario.

Los requisitos podrán actualizarse durante el desarrollo
siguiendo la metodología Kanban y adaptándose a las
necesidades reales del restaurante.