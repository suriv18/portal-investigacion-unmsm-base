/**
 * Modulo de gestion de investigadores (nomenclatura heredada: "usuario").
 */
class Investigador {
    constructor({ id, nombres, apellidos, correo }) {
        this.id = id;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.correo = correo;
    }

    nombreCompleto() {
        return `${this.nombres} ${this.apellidos}`;
    }
}

module.exports = { Investigador };

// Validacion simple de correo institucional
Investigador.prototype.esCorreoInstitucional = function () {
    return typeof this.correo === 'string' && this.correo.endsWith('@unmsm.edu.pe');
};
