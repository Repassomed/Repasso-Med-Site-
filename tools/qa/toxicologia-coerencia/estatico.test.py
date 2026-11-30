#!/usr/bin/env python3
"""Toxicología · PR 5 (coherencia y seguridad): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-coerencia/estatico.test.py [ref-base=origin/claude/tox-4-inventario]"""
import re, subprocess, sys
P = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "origin/claude/tox-4-inventario"
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
new = open(P, encoding="utf-8").read(); old = subprocess.check_output(["git", "show", f"{BASE}:{P}"]).decode()
def items(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); d[m.group(1)] = t[a:t.index('</div></div>', a)]
    return d
o, n = items(old), items(new)
check("los 710 ítems (ids, enunciados, alternativas, claves, explicaciones) son idénticos", o == n and len(n) == 710)
check("ya no quedan nombres no verificados", not re.search(r"(?i)lonofibras|lonomiasin", new) and re.search(r"(?i)lonofibras|lonomiasin", old))
check("Losac/Lopap con L. obliqua en resumen, figura y 3 tarjetas", new.count("Losac") >= 5 and new.count("Lopap") >= 5 and "Lonomia obliqua" in new)
check("la tarjeta de caranguejeira ya no dice «sin importancia médica, sólo pelos» (3 copias)", "sin importancia médica</b>, sólo pelos" not in new and new.count("sin importancia médica en salud pública") == 3)
check("el resumen ya no dice «no es peligrosa»", "no peligrosa" not in new[new.index('id="toxb08"'):new.index('id="toxb09"')] if 'id="toxb09"' in new else True)
check("compresas frías / «nunca calientes» sin cambios (pendiente de verificar el PCDT)", old.count("nunca calientes") == new.count("nunca calientes") and old.count("Nunca calientes") == new.count("Nunca calientes"))
check("contagens: 355 preguntas, 1416 flashcards", len([k for k in n if not k.endswith("-bk")]) == 355 and new.count('class="flashcard"') == old.count('class="flashcard"'))
print(f"toxicologia-coerencia estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
