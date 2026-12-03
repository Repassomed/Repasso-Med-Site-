#!/usr/bin/env python3
"""Toxicología · PR 3/3 (cruce del PDF P2_260523, 53 páginas): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-p2-pdf/estatico.test.py [ref-base=origin/claude/tox-2-fotos-prova]
Confere: los 706 ids de la PR 2 siguen presentes; cambios = rótulo de q-b01q05, q-b03q07 y q-b05q19 (cuerpo y banco), con alternativas/clave/explicación idénticas;
2 preguntas nuevas q-b08q26 y q-b08q27 (+ espejos); sin escala 5/10/20 como conducta; cuerpo = banco; «Basada» 96 / «complementaria» 259 / 355; V/F 35; bloque 08 = 27."""
import re, subprocess, sys
from collections import Counter
P = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "origin/claude/tox-2-fotos-prova"
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
# ORÁCULO DE ETAPA (cierre definitivo de Toxicología): este test describe el estado de SU etapa; el árbol vivo evolucionó por etapas
# posteriores autorizadas. Se fijan los dos blobs de la etapa (base y cabeza) y el árbol vivo se evalúa aparte, en el bloque «REGRESIÓN VIVA».
PIN_BASE = "5488a03596f0fe0de6eeaf4c5c0bc8891cbbe6e0"; PIN_HEAD = "d9515adc7d3de648d731e519aa8871df370de17f"
new_txt = subprocess.check_output(["git", "show", f"{PIN_HEAD}:{P}"]).decode(); old = subprocess.check_output(["git", "show", f"{PIN_BASE}:{P}"]).decode()
def items(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); d[m.group(1)] = t[a:t.index('</div></div>', a)]
    return d
o, n = items(old), items(new_txt)
NUEVOS = {"q-b08q26", "q-b08q26-bk", "q-b08q27", "q-b08q27-bk"}
check("los 706 ids de la PR 2 siguen presentes y solo se añaden los 4 nuevos", set(o) <= set(n) and set(n) - set(o) == NUEVOS and len(n) == 710, sorted(set(n) - set(o)))
mud = sorted(k for k in o if o[k] != n[k])
RELAB = ["q-b01q05", "q-b01q05-bk", "q-b03q07", "q-b03q07-bk", "q-b05q19", "q-b05q19-bk"]
check("solo cambian 6 ítems existentes: 3 rótulos (cuerpo + banco)", mud == sorted(RELAB), mud)
OLD = '<span class="quiz-tag variante">Pregunta complementaria</span>'; NEW = '<span class="quiz-tag oficial">Basada en preguntas de examen</span>'
check("en los 6 de rótulo el único cambio es el rótulo", all(o[k].replace(OLD, NEW) == n[k] for k in RELAB))
for k in ("q-b08q14", "q-b08q14-bk", "q-b08q07", "q-b05q27"):
    check(f"{k}: idéntico a la PR 2 (la dosis oficial de la PR 1 no se toca)", o[k] == n[k])
for k in ("q-b08q26", "q-b08q26-bk"):
    check(f"{k}: solo referencia oficial (moderado 5 · grave 10); sin escala 5/10/20 como conducta", "20 ampollas" not in n[k] and "grave 20" not in n[k] and "5 ampollas en el moderado, 10 en el grave" in n[k] and "pendiente de verificación" in n[k])
check("«20 ampollas» aparece las mismas veces que en la PR 2 y no se presenta la escala 5/10/20 como conducta", new_txt.count("20 ampollas") == old.count("20 ampollas") and "grave 20" not in new_txt and "Escala de la cátedra (Clase 8, slide 44)" not in new_txt)
check("resumen y tarjetas de la PR 1 intactos (referencia oficial ×4 en resumen y tarjetas)", new_txt.count("Según el Ministerio de Salud de Brasil y la bula profesional del Butantan (2024)") == old.count("Según el Ministerio de Salud de Brasil y la bula profesional del Butantan (2024)") == 4)
check("q-b08q27: la araña marrón no se describe sin sangrado en la forma visceral; suero según gravedad", "en la forma visceral grave, hemólisis" in n["q-b08q27"] and "menos típico" in n["q-b08q27"] and "coagulopatía o CID en casos graves" in n["q-b08q27"] and "no hay hematomas espontáneos ni sangrado de encías" not in n["q-b08q27"] and "basta para pensar en el suero" not in n["q-b08q27"])
corpo = [k for k in n if not k.endswith("-bk")]
check("cuerpo = banco", all(n[k] == n[k + "-bk"].replace(k + "-bk", k) for k in corpo))
bas = [k for k in corpo if 'quiz-tag oficial' in n[k][:400]]; com = [k for k in corpo if 'quiz-tag variante' in n[k][:400]]
check("«Basada» 96 y «complementaria» 259, total 355 (PR 2: 92 + 3 rótulos + q-b08q26; q-b08q27 es complementaria)", len(corpo) == 355 and len(bas) == 96 and len(com) == 259, (len(bas), len(com), len(corpo)))
check("V/F 35", len([k for k in corpo if "tf-buttons" in n[k]]) == 35)
b08 = [k for k in corpo if k.startswith("q-b08q")]
sec = new_txt[new_txt.index('id="toxb08"'):new_txt.index('</section>', new_txt.index('id="toxb08"'))]
check("bloque 08 = 27 y su introducción dice «Veintisiete»", len(b08) == 27 and "<p>Veintisiete preguntas. Las marcadas como" in sec)
check("subtítulo del banco «(27 preguntas)» y cabecera 355/320/35", "orugas <small>(27 preguntas)" in new_txt and all(x in new_txt for x in ["<span>355 preguntas</span>", "<span>320 de múltiple opción</span>", "<span>35 de verdadero o falso</span>"]))
for k, tag in (("q-b08q26", "oficial"), ("q-b08q27", "variante")):
    check(f"{k}: rótulo correcto ({tag}), 4 alternativas, 1 clave, explicación y trampa", f'quiz-tag {tag}' in n[k][:400] and n[k].count("<li>") == 4 and n[k].count("<strong>") == 1 and 'class="rmc-trap"' in n[k])
c = Counter(re.search(r'<strong>([a-d])\)', n[k]).group(1) for k in corpo if "tf-buttons" not in n[k])
check("letras a/b/c/d sin viés (≤ 2 de diferencia): a80 b79 c81 d80", dict(c) == {"a": 80, "b": 79, "c": 81, "d": 80} and max(c.values()) - min(c.values()) <= 2, dict(c))
# ---- REGRESIÓN VIVA: el árbol actual conserva todo lo de la etapa fijada; lo que cambió está declarado y sin tocar clave/alternativas salvo lo registrado ----
# NOTA: las listas esperadas de abajo son una INSTANTÁNEA del árbol al cierre definitivo (03/12/2026): documentan la evolución autorizada posterior a la etapa; una etapa futura debe actualizarlas de forma explícita.
_live = open(P, encoding="utf-8").read()
def _it(t):
    D = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); D[m.group(1)] = t[a:t.index('</div></div>', a)]
    return D
_L, _S = _it(_live), _it(subprocess.check_output(["git", "show", f"{PIN_HEAD}:{P}"]).decode())
_op = lambda x: re.findall(r"<li[^>]*>.*?</li>", x, re.S); _ky = lambda x: (re.search(r"<strong>([a-d])\)", x) or [None, None])[1]
_cambia = sorted(k for k in _S if _L.get(k) != _S[k])
_claves = sorted(k for k in _cambia if _op(_L[k]) != _op(_S[k]) or _ky(_L[k]) != _ky(_S[k]))
check("REGRESIÓN VIVA: ningún ítem de la etapa fijada desapareció del árbol vivo", all(k in _L for k in _S), [k for k in _S if k not in _L])
check("REGRESIÓN VIVA: los ítems que difieren de la etapa son los declarados (evolución autorizada posterior; ver pack §11/§12)", _cambia == ['q-b08q02', 'q-b08q02-bk', 'q-b08q03', 'q-b08q03-bk', 'q-b08q10', 'q-b08q10-bk', 'q-b08q13', 'q-b08q13-bk', 'q-b08q21', 'q-b08q21-bk', 'q-b08q23', 'q-b08q23-bk', 'q-b10q02', 'q-b10q02-bk', 'q-b10q04', 'q-b10q04-bk', 'q-b10q11', 'q-b10q11-bk'], _cambia)
check("REGRESIÓN VIVA: alternativas/clave sólo difieren en q-b08q03 (etapa #766: opción b ahora = torniquete), q-b08q13 (reformulada en #792) y q-b10q02 (alternativa b, distractor: «reposición de potasio» → «corrección de los electrolitos alterados»; clave a intacta)", _claves == ['q-b08q03', 'q-b08q03-bk', 'q-b08q13', 'q-b08q13-bk', 'q-b10q02', 'q-b10q02-bk'], _claves)
check("REGRESIÓN VIVA: espejo = cuerpo en el árbol vivo y 357 preguntas · 714 ítems", all(_L[k] == _L[k + "-bk"].replace(k + "-bk", k) for k in _L if not k.endswith("-bk")) and len([k for k in _L if not k.endswith("-bk")]) == 357 and len(_L) == 714)
print(f"toxicologia-p2-pdf estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
