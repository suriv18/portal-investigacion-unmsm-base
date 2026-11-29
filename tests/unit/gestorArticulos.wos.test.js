const { test } = require('node:test');
const assert = require('node:assert');
const { GestorArticulos } = require('../../src/modules/publicaciones/gestor_articulos');

test('[US-12] calcularImpacto incluye el cuartil Web of Science', () => {
    const r = new GestorArticulos().calcularImpacto({ citas: 5, cuartilWos: 'Q1' });
    assert.strictEqual(r.cuartilWos, 'Q1');
});
