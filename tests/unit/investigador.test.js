const { test } = require('node:test');
const assert = require('node:assert');
const { Investigador } = require('../../src/modules/investigador_principal/investigador');

test('Investigador expone el nombre completo del investigador', () => {
    const p = new Investigador({ id: 1, nombres: 'Ana', apellidos: 'Quispe', correo: 'ana@unmsm.edu.pe' });
    assert.strictEqual(p.nombreCompleto(), 'Ana Quispe');
});

test('Investigador reconoce correo institucional UNMSM', () => {
    const p = new Investigador({ id: 2, nombres: 'Luis', apellidos: 'Rojas', correo: 'luis@unmsm.edu.pe' });
    assert.strictEqual(p.esCorreoInstitucional(), true);
});
