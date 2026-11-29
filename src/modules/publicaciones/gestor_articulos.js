/**
 * Gestor de articulos del Portal de Investigacion UNMSM.
 * Componente compartido: sera modificado concurrentemente por dos parejas (Practica 4).
 */
class GestorArticulos {
    calcularImpacto(articulo) {
        const citas = articulo.citas || 0;
        const percentilScopus = articulo.percentilScopus ?? null;
        const cuartilWos = articulo.cuartilWos ?? null;
        return { citas, indice: citas, percentilScopus, cuartilWos };
    }
}

module.exports = { GestorArticulos };
