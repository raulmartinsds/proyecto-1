CREATE TABLE categoria (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    seccion VARCHAR(20) NOT NULL,

    CHECK (TRIM(nombre) <> ''),
    CHECK (seccion IN ('carta', 'desayunos', 'vinos'))
);



CREATE UNIQUE INDEX categoria_nombre_seccion_unique
ON categoria (LOWER(TRIM(nombre)), seccion);

CREATE TABLE producto (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio NUMERIC(10,2) NOT NULL,
    imagen TEXT,
    disponible BOOLEAN NOT NULL DEFAULT TRUE,
    categoria_id UUID NOT NULL,

    CHECK (TRIM(nombre) <> ''),
    CHECK (precio > 0),

    FOREIGN KEY (categoria_id)
        REFERENCES categoria(id)
        ON DELETE RESTRICT
);

CREATE UNIQUE INDEX producto_nombre_categoria_unique
ON producto (LOWER(TRIM(nombre)), categoria_id);



CREATE TABLE tamano (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL UNIQUE,
    precio_extra NUMERIC(10,2) NOT NULL DEFAULT 0,

    CHECK (TRIM(nombre) <> ''),
    CHECK (precio_extra >= 0)
);



CREATE TABLE producto_tamano (
    producto_id UUID NOT NULL,
    tamano_id UUID NOT NULL,
    precio NUMERIC(10,2) NOT NULL,

    PRIMARY KEY (producto_id, tamano_id),

    FOREIGN KEY (producto_id)
        REFERENCES producto(id)
        ON DELETE CASCADE,

    FOREIGN KEY (tamano_id)
        REFERENCES tamano(id)
        ON DELETE RESTRICT,

    CHECK (precio > 0)
);



CREATE TABLE alergeno (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,

    CHECK (TRIM(nombre) <> '')
);

CREATE UNIQUE INDEX alergeno_nombre_unique
ON alergeno (LOWER(TRIM(nombre)));



CREATE TABLE producto_alergeno (
    producto_id UUID NOT NULL,
    alergeno_id UUID NOT NULL,

    PRIMARY KEY (producto_id, alergeno_id),

    FOREIGN KEY (producto_id)
        REFERENCES producto(id)
        ON DELETE CASCADE,

    FOREIGN KEY (alergeno_id)
        REFERENCES alergeno(id)
        ON DELETE RESTRICT
);



CREATE TABLE menu_diario (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fecha DATE NOT NULL UNIQUE,
    precio NUMERIC(10,2),
    publicado BOOLEAN NOT NULL DEFAULT FALSE,
    imagen TEXT,

    CHECK (precio IS NULL OR precio > 0),
    CHECK (imagen IS NULL OR TRIM(imagen) <> ''),
    CHECK (
        NOT publicado
        OR imagen IS NOT NULL
        OR precio IS NOT NULL
    )
);



CREATE TABLE plato_menu (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(150) NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    disponible BOOLEAN NOT NULL DEFAULT TRUE,
    menu_diario_id UUID NOT NULL,

    CHECK (TRIM(nombre) <> ''),
    CHECK (tipo IN ('primero', 'segundo', 'postre')),

    FOREIGN KEY (menu_diario_id)
        REFERENCES menu_diario(id)
        ON DELETE CASCADE
);



CREATE TABLE plato_menu_alergeno (
    plato_menu_id UUID NOT NULL,
    alergeno_id UUID NOT NULL,

    PRIMARY KEY (plato_menu_id, alergeno_id),

    FOREIGN KEY (plato_menu_id)
        REFERENCES plato_menu(id)
        ON DELETE CASCADE,

    FOREIGN KEY (alergeno_id)
        REFERENCES alergeno(id)
        ON DELETE RESTRICT
);



CREATE TABLE plato_recordado (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(150) NOT NULL,
    tipo VARCHAR(20) NOT NULL,

    CHECK (TRIM(nombre) <> ''),
    CHECK (tipo IN ('primero', 'segundo', 'postre'))
);

CREATE UNIQUE INDEX plato_recordado_nombre_tipo_unique
ON plato_recordado (LOWER(TRIM(nombre)), tipo);



CREATE TABLE idioma (
    codigo VARCHAR(10) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,

    CHECK (TRIM(codigo) <> ''),
    CHECK (TRIM(nombre) <> '')
);



CREATE TABLE traduccion_categoria (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    categoria_id UUID NOT NULL,
    idioma_codigo VARCHAR(10) NOT NULL,

    CHECK (TRIM(nombre) <> ''),

    UNIQUE (categoria_id, idioma_codigo),

    FOREIGN KEY (categoria_id)
        REFERENCES categoria(id)
        ON DELETE CASCADE,

    FOREIGN KEY (idioma_codigo)
        REFERENCES idioma(codigo)
        ON DELETE RESTRICT
);



CREATE TABLE traduccion_producto (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(150),
    descripcion TEXT,
    producto_id UUID NOT NULL,
    idioma_codigo VARCHAR(10) NOT NULL,

    CHECK (nombre IS NULL OR TRIM(nombre) <> ''),
    CHECK (
        nombre IS NOT NULL
        OR NULLIF(TRIM(descripcion), '') IS NOT NULL
    ),

    UNIQUE (producto_id, idioma_codigo),

    FOREIGN KEY (producto_id)
        REFERENCES producto(id)
        ON DELETE CASCADE,

    FOREIGN KEY (idioma_codigo)
        REFERENCES idioma(codigo)
        ON DELETE RESTRICT
);



CREATE TABLE traduccion_alergeno (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    alergeno_id UUID NOT NULL,
    idioma_codigo VARCHAR(10) NOT NULL,

    CHECK (TRIM(nombre) <> ''),

    UNIQUE (alergeno_id, idioma_codigo),

    FOREIGN KEY (alergeno_id)
        REFERENCES alergeno(id)
        ON DELETE CASCADE,

    FOREIGN KEY (idioma_codigo)
        REFERENCES idioma(codigo)
        ON DELETE RESTRICT
);



CREATE TABLE traduccion_plato_menu (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(150) NOT NULL,
    plato_menu_id UUID NOT NULL,
    idioma_codigo VARCHAR(10) NOT NULL,

    CHECK (TRIM(nombre) <> ''),

    UNIQUE (plato_menu_id, idioma_codigo),

    FOREIGN KEY (plato_menu_id)
        REFERENCES plato_menu(id)
        ON DELETE CASCADE,

    FOREIGN KEY (idioma_codigo)
        REFERENCES idioma(codigo)
        ON DELETE RESTRICT
);



CREATE TABLE traduccion_plato_recordado (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(150) NOT NULL,
    plato_recordado_id UUID NOT NULL,
    idioma_codigo VARCHAR(10) NOT NULL,

    CHECK (TRIM(nombre) <> ''),

    UNIQUE (plato_recordado_id, idioma_codigo),

    FOREIGN KEY (plato_recordado_id)
        REFERENCES plato_recordado(id)
        ON DELETE CASCADE,

    FOREIGN KEY (idioma_codigo)
        REFERENCES idioma(codigo)
        ON DELETE RESTRICT
);



CREATE TABLE usuario (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash TEXT NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'admin',

    CHECK (TRIM(nombre) <> ''),
    CHECK (TRIM(email) <> ''),
    CHECK (TRIM(password_hash) <> ''),
    CHECK (rol IN ('admin'))
);

CREATE UNIQUE INDEX usuario_email_unique
ON usuario (LOWER(TRIM(email)));