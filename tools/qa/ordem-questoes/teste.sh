#!/usr/bin/env bash
# Uso: teste.sh MATERIA.html [REF_GIT=origin/main]  — prova que só a ordem mudou vs. a referência.
set -e
M="$1"; REF="${2:-origin/main}"
D="Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas"
cd "$(git rev-parse --show-toplevel)"
git show "$REF:$D/$M" > /tmp/ordem-antes.html
python3 tools/qa/ordem-questoes/ordem.py verificar /tmp/ordem-antes.html "$D/$M"
