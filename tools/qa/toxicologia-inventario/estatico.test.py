#!/usr/bin/env python3
"""Toxicología · regeneración aislada del inventario (PR 5, árbol final): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-inventario/estatico.test.py [ref-base=origin/claude/tox-4-coherencia-seguridad]
Confere: de docs/layout-ensaio/inventario.json cambia UNA sola línea (la de toxicologia) y las demás quedan idénticas byte a byte;
la línea nueva es JSON válido y sus cuentas coinciden con el HTML (355 preguntas = 710 ítems, bloque 05 = 27, bloque 08 = 27, flashcards 1416)."""
import json, re, subprocess, sys
INV = "docs/layout-ensaio/inventario.json"
HTML = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "origin/claude/tox-4-coherencia-seguridad"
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
def sec_html(sid):
    m = re.search(r'<section[^>]*\bid="%s"' % re.escape(sid), h)
    a = m.start(); b = h.index("</section>", a)
    return h[a:b]
bad = []
for sec in t["secoes"]:
    if not re.search(r'<section[^>]*\bid="%s"' % re.escape(sec["id"]), h):
        bad.append((sec["id"], "sección ausente en el HTML")); continue
    x = sec_html(sec["id"])
    ids = re.findall(r'<div class="quiz-item" id="([^"]+)"', x)
    if sorted(ids) != sorted(sec["quizIds"]) or len(ids) != sec["quiz"]: bad.append((sec["id"], "preguntas", len(ids), sec["quiz"]))
    if x.count('class="flashcard"') != sec["fc"]: bad.append((sec["id"], "flashcards", x.count('class="flashcard"'), sec["fc"]))
check("cada una de las %d secciones del inventario coincide con el HTML real (ids de preguntas, nº de preguntas y de flashcards)" % len(t["secoes"]), not bad, bad[:5])
sec_ids = re.findall(r'<section[^>]*\bid="([^"]+)"', h)
check("el inventario no omite ninguna sección del HTML", sorted(sec_ids) == sorted(s["id"] for s in t["secoes"]), (len(sec_ids), len(t["secoes"])))
check("totales: corpo 355, banco 355, flashcards = ocurrencias en el HTML", t["questoes"]["corpo"] == 355 and t["questoes"]["banco"] == 355 and t["flashcards"]["total"] == h.count('class="flashcard"'), (t["questoes"]["corpo"], t["questoes"]["banco"], t["flashcards"]["total"], h.count('class="flashcard"')))
check("sin ids duplicados ni erros en la medición", not t["idsDuplicados"] and not t["erros"], (t["idsDuplicados"], t["erros"]))
print(f"toxicologia-inventario estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
