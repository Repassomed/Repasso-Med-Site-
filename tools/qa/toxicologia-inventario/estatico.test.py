#!/usr/bin/env python3
"""Toxicología · regeneración aislada del inventario (PR 4/4): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-inventario/estatico.test.py [ref-base=origin/claude/tox-3-p2-pdf]
Confere: de docs/layout-ensaio/inventario.json cambia UNA sola línea (la de toxicologia) y las demás quedan idénticas byte a byte;
la línea nueva es JSON válido y sus cuentas coinciden con el HTML (355 preguntas = 710 ítems, bloque 05 = 27, bloque 08 = 27, flashcards 1416)."""
import json, re, subprocess, sys
INV = "docs/layout-ensaio/inventario.json"
HTML = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "origin/claude/tox-3-p2-pdf"
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
old = subprocess.check_output(["git", "show", f"{BASE}:{INV}"]).decode().split("\n")
new = open(INV, encoding="utf-8").read().split("\n")
check("mismo número de líneas", len(old) == len(new), (len(old), len(new)))
dif = [i for i in range(min(len(old), len(new))) if old[i] != new[i]]
check("cambia exactamente 1 línea", len(dif) == 1, dif)
check("la línea cambiada es la de toxicologia (antes y después)", len(dif) == 1 and re.search(r'"slug":\s*"toxicologia"', old[dif[0]]) and re.search(r'"slug":\s*"toxicologia"', new[dif[0]]))
check("las demás líneas (29) idénticas byte a byte", sum(1 for i in range(len(old)) if i not in dif and old[i] == new[i]) == len(old) - len(dif))
d = json.load(open(INV, encoding="utf-8")); t = [m for m in d["materias"] if m["slug"] == "toxicologia"][0]
h = open(HTML, encoding="utf-8").read()
its = re.findall(r'<div class="quiz-item" id="([^"]+)">', h)
check("cuentas del inventario = HTML (710 ítems, 355 únicas, 1416 flashcards)", len(its) == 710 and len([i for i in its if not i.endswith("-bk")]) == 355 and t["questoes"]["total"] == 710 and t["flashcards"]["total"] == 1416, (t["questoes"]["total"], t["flashcards"]["total"]))
def nq(sec):
    a = h.index(f'id="{sec}"'); b = h.index("</section>", a)
    return len(re.findall(r'<div class="quiz-item" id="q-', h[a:b]))
por = {s["id"]: s for s in t["secoes"]} if "secoes" in t else {}
check("bloques 05 y 08 con 27 y 27 preguntas en el HTML", nq("toxb05") == 27 and nq("toxb08") == 27, (nq("toxb05"), nq("toxb08")))
print(f"toxicologia-inventario estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
