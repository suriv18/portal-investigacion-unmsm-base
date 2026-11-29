#!/usr/bin/env bash
# Rol Tracker (XP): audita que cada commit del sprint tenga etiqueta de historia
# de usuario [US-nn] y una prueba asociada. Uso: scripts/tracker_report.sh [rango-git]
# Ejemplo: scripts/tracker_report.sh main..HEAD
RANGE="${1:-origin/main..HEAD}"
declare -A TEST_SEEN
fail=0
printf '%-8s %-8s %-9s %-14s %s\n' "SHA" "HISTORIA" "TIPO" "VERIFICACION" "MENSAJE"
printf '%s\n' "------------------------------------------------------------------------------------------"
while IFS=$'\t' read -r sha subject; do
  us=$(grep -oE '\[US-[0-9]+\]' <<<"$subject" | head -1)
  tipo=$(sed -E 's/^([a-z]+)(\(.*\))?!?:.*/\1/' <<<"$subject")
  case "$tipo" in
    chore|docs|ci|build|merge|Merge) exento=1 ;;
    *) exento=0 ;;
  esac
  if [ -z "$us" ]; then
    if [ "$exento" = 1 ]; then estado="EXENTO(sin US)"; else estado="FALLA:SIN-US"; fail=1; fi
  else
    if [ "$tipo" = "test" ]; then TEST_SEEN[$us]=1; estado="OK:prueba"
    elif [ "${TEST_SEEN[$us]}" = 1 ]; then estado="OK:con-prueba"
    elif [ "$exento" = 1 ]; then estado="EXENTO"
    else estado="FALLA:SIN-PRUEBA"; fail=1; fi
  fi
  printf '%-8s %-8s %-9s %-14s %s\n' "${sha:0:7}" "${us:-—}" "$tipo" "$estado" "$subject"
done < <(git log --reverse --no-merges --format='%H%x09%s' "$RANGE")
echo "------------------------------------------------------------------------------------------"
[ "$fail" = 0 ] && echo "TRACKER: todos los commits cumplen trazabilidad (US + prueba)." || echo "TRACKER: hay commits sin trazabilidad. Revisar."
exit $fail
