# Portal de Investigacion UNMSM

Proyecto base del laboratorio de Gestion de Configuracion de Software (SCM) en entornos agiles
(Bendix & Ekman, Capitulo VII) - UNMSM FISI UPG.

## Requisitos
- Node.js >= 22, Git >= 2.30

## Puesta en marcha
```bash
cp .env.example .env     # completar valores locales; .env NO se versiona
npm install
npm test                 # suite completa (unitarias + aceptacion)
```

## Estructura (items de configuracion)
| Ruta | Contenido |
|------|-----------|
| `src/modules/` | Modulos de negocio (investigacion, investigador_principal, publicaciones) |
| `tests/unit`, `tests/acceptance` | Pruebas unitarias y de aceptacion (auditoria funcional) |
| `migrations/` | Esquemas de base de datos |
| `scripts/` | `tracker_report.sh` (trazabilidad), `scm_physical_audit.sh` (auditoria fisica y BOM) |

## Releases
La linea de release (`release/vX.Y.Z`) se bifurca de `main`; se aprueban la auditoria funcional
(`npm run test:acceptance`) y la fisica (`scripts/scm_physical_audit.sh`) antes de etiquetar con `git tag -a`.
