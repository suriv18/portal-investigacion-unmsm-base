const { test } = require('node:test');
const assert = require('node:assert');
const { GestorArticulos } = require('../../src/modules/publicaciones/gestor_articulos');

test('[US-11] calcularImpacto incluye el percentil Scopus', () => {
    const r = new GestorArticulos().calcularImpacto({ citas: 5, percentilScopus: 91 });
    assert.strictEqual(r.percentilScopus, 91);
});
