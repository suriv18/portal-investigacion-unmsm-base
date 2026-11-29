/**
 * Repositorio de lineas de investigacion (US-07, criterio 2).
 * Implementacion en memoria; el esquema relacional equivalente esta en
 * migrations/001_crear_lineas_investigacion.sql.
 */
class LineaInvestigacionRepository {
    constructor() {
        this.lineas = [];
        this.siguienteId = 1;
    }

    guardar(datos) {
        const linea = { id: this.siguienteId++, ...datos };
        this.lineas.push(linea);
        return linea;
    }

    existeCodigo(codigoRenacyt) {
        return this.lineas.some((l) => l.codigoRenacyt === codigoRenacyt);
    }

    listarPorFacultad(facultad) {
        return this.lineas.filter((l) => l.facultad === facultad);
    }
}

module.exports = { LineaInvestigacionRepository };
