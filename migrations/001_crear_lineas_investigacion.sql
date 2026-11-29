-- US-07: persistencia de lineas de investigacion asociadas a una facultad
CREATE TABLE IF NOT EXISTS lineas_investigacion (
    id              SERIAL       PRIMARY KEY,
    nombre          VARCHAR(200) NOT NULL,
    codigo_renacyt  CHAR(8)      NOT NULL UNIQUE CHECK (codigo_renacyt ~ '^[A-Z][0-9]{7}$'),
    facultad        VARCHAR(50)  NOT NULL,
    creado_en       TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lineas_facultad ON lineas_investigacion (facultad);
