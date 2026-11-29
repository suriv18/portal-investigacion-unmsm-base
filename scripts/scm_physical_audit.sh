#!/usr/bin/env bash
# Auditoria Fisica SCM (Practica 5): verifica componentes y genera el BOM con SHA-256.
set -euo pipefail
VERSION="${1:-v1.0.0-rc1}"
mkdir -p dist
echo "=================================================="
echo " AUDITORIA FISICA SCM - PORTAL INVESTIGACION UNMSM"
echo " Fecha: $(date -u +'%Y-%m-%dT%H:%M:%SZ') | Version: ${VERSION}"
echo " Commit SHA: $(git rev-parse HEAD)"
echo "=================================================="
echo "[1/4] Verificando presencia de configuracion base (.env.example)..."
test -f .env.example && echo "OK: .env.example presente."
echo "[2/4] Verificando esquemas y migraciones de BD..."
test -d migrations/ && echo "OK: Directorio migrations presente."
echo "[3/4] Verificando documentacion arquitectonica institucional..."
test -f README.md && echo "OK: Documentacion base presente."
echo "[4/4] Generando inventario criptografico de artefactos (BOM)..."
# Hash SHA-256 de cada artefacto versionado (reconstruccion exacta) + digest global del arbol
git ls-files -z | xargs -0 sha256sum > "dist/BOM_MANIFEST_${VERSION}.sha256"
git ls-tree -r HEAD | sha256sum > "dist/BOM_TREE_DIGEST_${VERSION}.sha256"
echo "BOM generado exitosamente:"
echo "  - dist/BOM_MANIFEST_${VERSION}.sha256 ($(wc -l < "dist/BOM_MANIFEST_${VERSION}.sha256") artefactos)"
echo "  - dist/BOM_TREE_DIGEST_${VERSION}.sha256 ($(cut -d' ' -f1 "dist/BOM_TREE_DIGEST_${VERSION}.sha256"))"
echo "AUDITORIA FISICA: APROBADA"
