-- Datos iniciales de El Rincón de José y Paula.
-- Datos simulados exclusivamente para desarrollo.
-- Los precios, ingredientes y alérgenos deberán verificarse
-- antes de publicar la carta real.

BEGIN;

-- ==================================================
-- IDIOMAS
-- ==================================================

INSERT INTO idioma (codigo, nombre)
VALUES
    ('es', 'Español'),
    ('en', 'English')
ON CONFLICT DO NOTHING;


-- ==================================================
-- CATEGORÍAS
-- ==================================================

INSERT INTO categoria (nombre, seccion)
VALUES
    ('Raciones', 'carta'),
    ('Bocadillos', 'carta'),
    ('Pinchos', 'carta'),
    ('Sándwiches', 'carta'),
    ('Platos combinados', 'carta'),
    ('Ensaladas', 'carta'),
    ('Postres', 'carta'),
    ('Desayunos', 'desayunos'),
    ('Vinos blancos', 'vinos'),
    ('Vinos tintos', 'vinos'),
    ('Vinos rosados', 'vinos')
ON CONFLICT DO NOTHING;


-- ==================================================
-- TAMAÑOS
-- ==================================================

INSERT INTO tamano (nombre, precio_extra)
VALUES
    ('Pulga', 0.50),
    ('Montado', 0.50),
    ('Bocadillo XXL', 1.00),
    ('Copa', 0),
    ('Botella', 0)
ON CONFLICT DO NOTHING;


-- ==================================================
-- ALÉRGENOS
-- ==================================================

INSERT INTO alergeno (nombre)
VALUES
    ('Cereales con gluten'),
    ('Crustáceos'),
    ('Huevos'),
    ('Pescado'),
    ('Cacahuetes'),
    ('Soja'),
    ('Leche'),
    ('Frutos de cáscara'),
    ('Apio'),
    ('Mostaza'),
    ('Sésamo'),
    ('Dióxido de azufre y sulfitos'),
    ('Altramuces'),
    ('Moluscos')
ON CONFLICT DO NOTHING;


-- ==================================================
-- PRODUCTOS
-- ==================================================

INSERT INTO producto (
    nombre,
    descripcion,
    precio,
    categoria_id
)
SELECT
    datos.nombre,
    datos.descripcion,
    datos.precio,
    categoria.id
FROM (
    VALUES
        ('Patatas bravas', 'Patatas fritas con salsa brava', 6.50, 'Raciones', 'carta'),
        ('Huevos rotos con jamón', 'Patatas fritas, huevos y jamón serrano', 12.50, 'Raciones', 'carta'),
        ('Bocadillo de jamón', 'Jamón serrano', 3.75, 'Bocadillos', 'carta'),
        ('Bocadillo de tortilla', 'Tortilla de patatas casera', 3.00, 'Bocadillos', 'carta'),
        ('Pincho de tortilla', 'Tortilla de patatas', 3.50, 'Pinchos', 'carta'),
        ('Sándwich mixto', 'Jamón cocido y queso', 4.50, 'Sándwiches', 'carta'),
        ('Combinado de pollo', 'Pollo a la plancha, huevo frito, patatas y ensalada', 12.50, 'Platos combinados', 'carta'),
        ('Ensalada mixta', 'Lechuga, tomate, cebolla, atún y huevo', 8.50, 'Ensaladas', 'carta'),
        ('Flan casero', 'Flan de huevo con caramelo', 4.00, 'Postres', 'carta'),
        ('Desayuno completo', 'Café con leche, tostada y zumo de naranja', 6.50, 'Desayunos', 'desayunos'),
        ('Verdejo', 'Vino blanco de Rueda', 3.00, 'Vinos blancos', 'vinos'),
        ('Rioja crianza', 'Vino tinto de Rioja', 3.50, 'Vinos tintos', 'vinos'),
        ('Rosado de Navarra', 'Vino rosado afrutado', 3.00, 'Vinos rosados', 'vinos')

) AS datos(nombre, descripcion, precio, categoria_nombre, seccion)

INNER JOIN categoria
    ON LOWER(TRIM(categoria.nombre)) = LOWER(TRIM(datos.categoria_nombre))
    AND categoria.seccion = datos.seccion

ON CONFLICT DO NOTHING;


-- ==================================================
-- PRECIOS DE PRODUCTOS POR TAMAÑO
-- ==================================================

INSERT INTO producto_tamano (
    producto_id,
    tamano_id,
    precio
)
SELECT
    producto.id,
    tamano.id,
    datos.precio
FROM (
    VALUES
        ('Bocadillo de jamón', 'Bocadillos', 'carta', 'Pulga', 3.75),
        ('Bocadillo de jamón', 'Bocadillos', 'carta', 'Montado', 4.50),
        ('Bocadillo de jamón', 'Bocadillos', 'carta', 'Bocadillo XXL', 5.50),

        ('Bocadillo de tortilla', 'Bocadillos', 'carta', 'Pulga', 3.00),
        ('Bocadillo de tortilla', 'Bocadillos', 'carta', 'Montado', 4.00),
        ('Bocadillo de tortilla', 'Bocadillos', 'carta', 'Bocadillo XXL', 5.00),

        ('Verdejo', 'Vinos blancos', 'vinos', 'Copa', 3.00),
        ('Verdejo', 'Vinos blancos', 'vinos', 'Botella', 12.00),

        ('Rioja crianza', 'Vinos tintos', 'vinos', 'Copa', 3.50),
        ('Rioja crianza', 'Vinos tintos', 'vinos', 'Botella', 15.00),

        ('Rosado de Navarra', 'Vinos rosados', 'vinos', 'Copa', 3.00),
        ('Rosado de Navarra', 'Vinos rosados', 'vinos', 'Botella', 12.00)

) AS datos(producto_nombre, categoria_nombre, seccion, tamano_nombre, precio)

INNER JOIN categoria
    ON LOWER(TRIM(categoria.nombre)) = LOWER(TRIM(datos.categoria_nombre))
    AND categoria.seccion = datos.seccion

INNER JOIN producto
    ON LOWER(TRIM(producto.nombre)) = LOWER(TRIM(datos.producto_nombre))
    AND producto.categoria_id = categoria.id

INNER JOIN tamano
    ON tamano.nombre = datos.tamano_nombre

ON CONFLICT DO NOTHING;


-- ==================================================
-- ALÉRGENOS DE LOS PRODUCTOS
-- ==================================================

INSERT INTO producto_alergeno (
    producto_id,
    alergeno_id
)
SELECT
    producto.id,
    alergeno.id
FROM (
    VALUES
        ('Huevos rotos con jamón', 'Raciones', 'carta', 'Huevos'),

        ('Bocadillo de jamón', 'Bocadillos', 'carta', 'Cereales con gluten'),

        ('Bocadillo de tortilla', 'Bocadillos', 'carta', 'Cereales con gluten'),
        ('Bocadillo de tortilla', 'Bocadillos', 'carta', 'Huevos'),

        ('Pincho de tortilla', 'Pinchos', 'carta', 'Huevos'),

        ('Sándwich mixto', 'Sándwiches', 'carta', 'Cereales con gluten'),
        ('Sándwich mixto', 'Sándwiches', 'carta', 'Leche'),

        ('Combinado de pollo', 'Platos combinados', 'carta', 'Huevos'),

        ('Ensalada mixta', 'Ensaladas', 'carta', 'Huevos'),
        ('Ensalada mixta', 'Ensaladas', 'carta', 'Pescado'),

        ('Flan casero', 'Postres', 'carta', 'Huevos'),
        ('Flan casero', 'Postres', 'carta', 'Leche'),

        ('Desayuno completo', 'Desayunos', 'desayunos', 'Cereales con gluten'),
        ('Desayuno completo', 'Desayunos', 'desayunos', 'Leche'),

        ('Verdejo', 'Vinos blancos', 'vinos', 'Dióxido de azufre y sulfitos'),
        ('Rioja crianza', 'Vinos tintos', 'vinos', 'Dióxido de azufre y sulfitos'),
        ('Rosado de Navarra', 'Vinos rosados', 'vinos', 'Dióxido de azufre y sulfitos')

) AS datos(producto_nombre, categoria_nombre, seccion, alergeno_nombre)

INNER JOIN categoria
    ON LOWER(TRIM(categoria.nombre)) = LOWER(TRIM(datos.categoria_nombre))
    AND categoria.seccion = datos.seccion

INNER JOIN producto
    ON LOWER(TRIM(producto.nombre)) = LOWER(TRIM(datos.producto_nombre))
    AND producto.categoria_id = categoria.id

INNER JOIN alergeno
    ON LOWER(TRIM(alergeno.nombre)) = LOWER(TRIM(datos.alergeno_nombre))

ON CONFLICT DO NOTHING;


-- ==================================================
-- TRADUCCIONES DE CATEGORÍAS
-- ==================================================

INSERT INTO traduccion_categoria (
    categoria_id,
    idioma_codigo,
    nombre
)
SELECT
    categoria.id,
    'en',
    datos.nombre_en
FROM (
    VALUES
        ('Raciones', 'carta', 'Sharing plates'),
        ('Bocadillos', 'carta', 'Baguette sandwiches'),
        ('Pinchos', 'carta', 'Small bites'),
        ('Sándwiches', 'carta', 'Sandwiches'),
        ('Platos combinados', 'carta', 'Combination plates'),
        ('Ensaladas', 'carta', 'Salads'),
        ('Postres', 'carta', 'Desserts'),
        ('Desayunos', 'desayunos', 'Breakfast'),
        ('Vinos blancos', 'vinos', 'White wines'),
        ('Vinos tintos', 'vinos', 'Red wines'),
        ('Vinos rosados', 'vinos', 'Rosé wines')

) AS datos(nombre_es, seccion, nombre_en)

INNER JOIN categoria
    ON LOWER(TRIM(categoria.nombre)) = LOWER(TRIM(datos.nombre_es))
    AND categoria.seccion = datos.seccion

ON CONFLICT DO NOTHING;


-- ==================================================
-- TRADUCCIONES DE PRODUCTOS
-- ==================================================

INSERT INTO traduccion_producto (
    producto_id,
    idioma_codigo,
    nombre,
    descripcion
)
SELECT
    producto.id,
    'en',
    datos.nombre_en,
    datos.descripcion_en
FROM (
    VALUES
        ('Patatas bravas', 'Raciones', 'carta',
        'Patatas bravas', 'Fried potatoes with spicy sauce'),

        ('Huevos rotos con jamón', 'Raciones', 'carta',
        'Broken eggs with Serrano ham', 'Fried potatoes, eggs and Serrano ham'),

        ('Bocadillo de jamón', 'Bocadillos', 'carta',
        'Serrano ham baguette', 'Serrano ham'),

        ('Bocadillo de tortilla', 'Bocadillos', 'carta',
        'Spanish omelette baguette', 'Homemade potato omelette'),

        ('Pincho de tortilla', 'Pinchos', 'carta',
        'Spanish omelette portion', 'Spanish potato omelette'),

        ('Sándwich mixto', 'Sándwiches', 'carta',
        'Ham and cheese sandwich', 'Cooked ham and cheese'),

        ('Combinado de pollo', 'Platos combinados', 'carta',
        'Chicken combination plate', 'Grilled chicken, fried egg, chips and salad'),

        ('Ensalada mixta', 'Ensaladas', 'carta',
        'Mixed salad', 'Lettuce, tomato, onion, tuna and egg'),

        ('Flan casero', 'Postres', 'carta',
        'Homemade crème caramel', 'Egg custard with caramel'),

        ('Desayuno completo', 'Desayunos', 'desayunos',
        'Full breakfast', 'Coffee with milk, toast and orange juice'),

        ('Verdejo', 'Vinos blancos', 'vinos',
        'Verdejo', 'White wine from Rueda'),

        ('Rioja crianza', 'Vinos tintos', 'vinos',
        'Rioja Crianza', 'Red wine from Rioja'),

        ('Rosado de Navarra', 'Vinos rosados', 'vinos',
        'Navarra rosé', 'Fruity rosé wine')

) AS datos(nombre_es, categoria_nombre, seccion, nombre_en, descripcion_en)

INNER JOIN categoria
    ON LOWER(TRIM(categoria.nombre)) = LOWER(TRIM(datos.categoria_nombre))
    AND categoria.seccion = datos.seccion

INNER JOIN producto
    ON LOWER(TRIM(producto.nombre)) = LOWER(TRIM(datos.nombre_es))
    AND producto.categoria_id = categoria.id

ON CONFLICT DO NOTHING;


-- ==================================================
-- TRADUCCIONES DE ALÉRGENOS
-- ==================================================

INSERT INTO traduccion_alergeno (
    alergeno_id,
    idioma_codigo,
    nombre
)
SELECT
    alergeno.id,
    'en',
    datos.nombre_en
FROM (
    VALUES
        ('Cereales con gluten', 'Cereals containing gluten'),
        ('Crustáceos', 'Crustaceans'),
        ('Huevos', 'Eggs'),
        ('Pescado', 'Fish'),
        ('Cacahuetes', 'Peanuts'),
        ('Soja', 'Soybeans'),
        ('Leche', 'Milk'),
        ('Frutos de cáscara', 'Tree nuts'),
        ('Apio', 'Celery'),
        ('Mostaza', 'Mustard'),
        ('Sésamo', 'Sesame seeds'),
        ('Dióxido de azufre y sulfitos', 'Sulphur dioxide and sulphites'),
        ('Altramuces', 'Lupin'),
        ('Moluscos', 'Molluscs')

) AS datos(nombre_es, nombre_en)

INNER JOIN alergeno
    ON LOWER(TRIM(alergeno.nombre)) = LOWER(TRIM(datos.nombre_es))

ON CONFLICT DO NOTHING;


-- ==================================================
-- MENÚ DIARIO DE EJEMPLO
-- ==================================================

INSERT INTO menu_diario (
    fecha,
    precio,
    publicado
)
VALUES (
    '2026-12-22',
    16.90,
    TRUE
)
ON CONFLICT DO NOTHING;


-- ==================================================
-- PLATOS DEL MENÚ DIARIO
-- ==================================================

INSERT INTO plato_menu (
    nombre,
    tipo,
    menu_diario_id
)
SELECT
    datos.nombre,
    datos.tipo,
    menu_diario.id
FROM (
    VALUES
        ('Lentejas estofadas', 'primero'),
        ('Ensalada mixta', 'primero'),
        ('Sopa de cocido', 'primero'),

        ('Pollo asado', 'segundo'),
        ('Merluza a la plancha', 'segundo'),
        ('Filete de ternera', 'segundo'),

        ('Flan casero', 'postre'),
        ('Arroz con leche', 'postre')

) AS datos(nombre, tipo)

INNER JOIN menu_diario
    ON menu_diario.fecha = '2026-12-22'

WHERE NOT EXISTS (
    SELECT 1
    FROM plato_menu
    WHERE plato_menu.menu_diario_id = menu_diario.id
    AND LOWER(TRIM(plato_menu.nombre)) = LOWER(TRIM(datos.nombre))
    AND plato_menu.tipo = datos.tipo
);


-- ==================================================
-- ALÉRGENOS DEL MENÚ DIARIO
-- ==================================================

INSERT INTO plato_menu_alergeno (
    plato_menu_id,
    alergeno_id
)
SELECT
    plato_menu.id,
    alergeno.id
FROM plato_menu

INNER JOIN menu_diario
    ON plato_menu.menu_diario_id = menu_diario.id

INNER JOIN alergeno
    ON alergeno.nombre = 'Huevos'

WHERE menu_diario.fecha = '2026-12-22'
AND plato_menu.nombre = 'Flan casero'
AND plato_menu.tipo = 'postre'

ON CONFLICT DO NOTHING;


-- ==================================================
-- TRADUCCIONES DE PLATOS DEL MENÚ
-- ==================================================

INSERT INTO traduccion_plato_menu (
    plato_menu_id,
    idioma_codigo,
    nombre
)
SELECT
    plato_menu.id,
    'en',
    datos.nombre_en
FROM (
    VALUES
        ('Lentejas estofadas', 'primero', 'Lentil stew'),
        ('Ensalada mixta', 'primero', 'Mixed salad'),
        ('Sopa de cocido', 'primero', 'Spanish stew soup'),

        ('Pollo asado', 'segundo', 'Roast chicken'),
        ('Merluza a la plancha', 'segundo', 'Grilled hake'),
        ('Filete de ternera', 'segundo', 'Beef steak'),

        ('Flan casero', 'postre', 'Homemade caramel custard'),
        ('Arroz con leche', 'postre', 'Rice pudding')

) AS datos(nombre_es, tipo, nombre_en)

INNER JOIN plato_menu
    ON plato_menu.nombre = datos.nombre_es
    AND plato_menu.tipo = datos.tipo

INNER JOIN menu_diario
    ON plato_menu.menu_diario_id = menu_diario.id

WHERE menu_diario.fecha = '2026-12-22'

ON CONFLICT DO NOTHING;


-- ==================================================
-- PLATOS RECORDADOS PARA AUTOCOMPLETADO
-- ==================================================

INSERT INTO plato_recordado (
    nombre,
    tipo
)
SELECT DISTINCT
    plato_menu.nombre,
    plato_menu.tipo
FROM plato_menu

INNER JOIN menu_diario
    ON plato_menu.menu_diario_id = menu_diario.id

WHERE menu_diario.fecha = '2026-12-22'

ON CONFLICT DO NOTHING;


-- ==================================================
-- TRADUCCIONES DE PLATOS RECORDADOS
-- ==================================================

INSERT INTO traduccion_plato_recordado (
    plato_recordado_id,
    idioma_codigo,
    nombre
)
SELECT DISTINCT
    plato_recordado.id,
    traduccion_plato_menu.idioma_codigo,
    traduccion_plato_menu.nombre
FROM plato_recordado

INNER JOIN plato_menu
    ON LOWER(TRIM(plato_recordado.nombre)) = LOWER(TRIM(plato_menu.nombre))
    AND plato_recordado.tipo = plato_menu.tipo

INNER JOIN traduccion_plato_menu
    ON plato_menu.id = traduccion_plato_menu.plato_menu_id

INNER JOIN menu_diario
    ON plato_menu.menu_diario_id = menu_diario.id

WHERE menu_diario.fecha = '2026-12-22'

ON CONFLICT DO NOTHING;


-- Los usuarios se crearán cuando se implemente
-- el sistema de autenticación del backend.

COMMIT;