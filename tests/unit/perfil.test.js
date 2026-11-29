const { test } = require('node:test');
const assert = require('node:assert');
const { Perfil } = require('../../src/modules/investigador_principal/investigador');

test('Perfil expone el nombre completo del investigador', () => {
    const p = new Perfil({ id: 1, nombres: 'Ana', apellidos: 'Quispe', correo: 'ana@unmsm.edu.pe' });
    assert.strictEqual(p.nombreCompleto(), 'Ana Quispe');
});

test('Perfil reconoce correo institucional UNMSM', () => {
    const p = new Perfil({ id: 2, nombres: 'Luis', apellidos: 'Rojas', correo: 'luis@unmsm.edu.pe' });
    assert.strictEqual(p.esCorreoInstitucional(), true);
});
