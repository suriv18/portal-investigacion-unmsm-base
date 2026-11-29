/**
 * US-07: registro de lineas de investigacion con codigo RENACYT.
 * Criterio 1: el codigo RENACYT se valida con una expresion regular alfanumerica.
 */

// Formato RENACYT: una letra mayuscula seguida de 7 digitos (ej. P0123456)
const RENACYT_REGEX = /^[A-Z][0-9]{7}$/;

function validarRenacyt(codigo) {
    return typeof codigo === 'string' && RENACYT_REGEX.test(codigo);
}

class LineaInvestigacionService {
    constructor(repository) {
        this.repository = repository;
    }

    registrar({ nombre, codigoRenacyt, facultad }) {
        if (typeof nombre !== 'string' || nombre.trim() === '') {
            throw new Error('El nombre de la linea de investigacion es obligatorio');
        }
        if (typeof facultad !== 'string' || facultad.trim() === '') {
            throw new Error('La facultad es obligatoria');
        }
        if (!validarRenacyt(codigoRenacyt)) {
            throw new Error(`Codigo RENACYT invalido: ${codigoRenacyt}`);
        }
        if (this.repository.existeCodigo(codigoRenacyt)) {
            throw new Error(`Codigo RENACYT ya registrado: ${codigoRenacyt}`);
        }

        return this.repository.guardar({
            nombre: nombre.trim(),
            codigoRenacyt,
            facultad: facultad.trim(),
        });
    }
}

module.exports = { validarRenacyt, LineaInvestigacionService, RENACYT_REGEX };
