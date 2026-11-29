const { test } = require('node:test');
const assert = require('node:assert');
const { GestorArticulos } = require('../../src/modules/publicaciones/gestor_articulos');

test('calcularImpacto usa el numero de citas como indice base', () => {
    const r = new GestorArticulos().calcularImpacto({ citas: 12 });
    assert.strictEqual(r.indice, 12);
    assert.strictEqual(r.citas, 12);
});
