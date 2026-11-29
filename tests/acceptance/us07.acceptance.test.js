const { test, describe } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const { LineaInvestigacionService } = require('../../src/modules/investigacion/services');
const { LineaInvestigacionRepository } = require('../../src/modules/investigacion/repository');

describe('Aceptacion US-07: Investigador Principal registra una linea de investigacion con codigo RENACYT', () => {
    test('Escenario: registro exitoso queda indexado en la facultad FISI', () => {
        const repo = new LineaInvestigacionRepository();
        const servicio = new LineaInvestigacionService(repo);

        servicio.registrar({ nombre: 'Gobierno y Calidad Agil', codigoRenacyt: 'P1234567', facultad: 'FISI' });

        const lineas = repo.listarPorFacultad('FISI');
        assert.strictEqual(lineas.length, 1);
        assert.strictEqual(lineas[0].codigoRenacyt, 'P1234567');
    });

    test('Escenario: codigo RENACYT con formato incorrecto es rechazado', () => {
        const servicio = new LineaInvestigacionService(new LineaInvestigacionRepository());
        assert.throws(() => servicio.registrar({ nombre: 'X', codigoRenacyt: '1234', facultad: 'FISI' }), /RENACYT/);
    });

    test('Escenario: existe la migracion que persiste la linea con su facultad', () => {
        const sql = fs.readFileSync(path.join(__dirname, '../../migrations/001_crear_lineas_investigacion.sql'), 'utf8');
        assert.match(sql, /codigo_renacyt/);
        assert.match(sql, /facultad/);
    });
});
