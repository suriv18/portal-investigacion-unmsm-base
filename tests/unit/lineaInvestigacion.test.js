const { test, describe } = require('node:test');
const assert = require('node:assert');

const {
    validarRenacyt,
    LineaInvestigacionService,
} = require('../../src/modules/investigacion/services');
const { LineaInvestigacionRepository } = require('../../src/modules/investigacion/repository');

describe('US-07 - Validacion del codigo RENACYT (criterio 1)', () => {
    test('acepta un codigo alfanumerico valido (letra + 7 digitos)', () => {
        assert.strictEqual(validarRenacyt('P0123456'), true);
    });

    for (const invalido of ['', 'p0123456', '12345678', 'P012345', 'P01234567', 'P01-3456', null, undefined, 42]) {
        test(`rechaza el codigo invalido ${JSON.stringify(invalido)}`, () => {
            assert.strictEqual(validarRenacyt(invalido), false);
        });
    }
});

describe('US-07 - Servicio de registro de linea de investigacion (criterios 1 y 2)', () => {
    const datosValidos = { nombre: 'Ingenieria de Software Agil', codigoRenacyt: 'P0123456', facultad: 'FISI' };

    test('persiste la linea asociada a la facultad correspondiente', () => {
        const repo = new LineaInvestigacionRepository();
        const servicio = new LineaInvestigacionService(repo);

        const linea = servicio.registrar(datosValidos);

        assert.strictEqual(linea.facultad, 'FISI');
        assert.strictEqual(linea.codigoRenacyt, 'P0123456');
        assert.deepStrictEqual(repo.listarPorFacultad('FISI'), [linea]);
    });

    test('rechaza un codigo RENACYT invalido y no persiste nada', () => {
        const repo = new LineaInvestigacionRepository();
        const servicio = new LineaInvestigacionService(repo);

        assert.throws(() => servicio.registrar({ ...datosValidos, codigoRenacyt: 'XYZ' }), /RENACYT/);
        assert.strictEqual(repo.listarPorFacultad('FISI').length, 0);
    });

    test('exige nombre y facultad', () => {
        const servicio = new LineaInvestigacionService(new LineaInvestigacionRepository());

        assert.throws(() => servicio.registrar({ ...datosValidos, nombre: '  ' }), /nombre/);
        assert.throws(() => servicio.registrar({ ...datosValidos, facultad: '' }), /facultad/);
    });

    test('no permite registrar dos veces el mismo codigo RENACYT', () => {
        const servicio = new LineaInvestigacionService(new LineaInvestigacionRepository());
        servicio.registrar(datosValidos);

        assert.throws(() => servicio.registrar(datosValidos), /ya registrado/);
    });

    test('el repositorio aisla las facultades entre si', () => {
        const repo = new LineaInvestigacionRepository();
        const servicio = new LineaInvestigacionService(repo);
        servicio.registrar(datosValidos);
        servicio.registrar({ nombre: 'Genomica', codigoRenacyt: 'Q7654321', facultad: 'MEDICINA' });

        assert.strictEqual(repo.listarPorFacultad('FISI').length, 1);
        assert.strictEqual(repo.listarPorFacultad('MEDICINA').length, 1);
        assert.strictEqual(repo.listarPorFacultad('DERECHO').length, 0);
    });
});
