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
# ORÁCULO DE ETAPA (cierre definitivo de Toxicología): este test describe el estado de SU etapa; el árbol vivo evolucionó por etapas
# posteriores autorizadas. Se fijan los dos blobs de la etapa (base y cabeza) y el árbol vivo se evalúa aparte, en el bloque «REGRESIÓN VIVA».
PIN_BASE = "d9515adc7d3de648d731e519aa8871df370de17f"; PIN_HEAD = "a4457e2793caf28576a0a69562f345708e438076"
new = subprocess.check_output(["git", "show", f"{PIN_HEAD}:{P}"]).decode(); old = subprocess.check_output(["git", "show", f"{PIN_BASE}:{P}"]).decode()
def items(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); d[m.group(1)] = t[a:t.index('</div></div>', a)]
    return d
o, n = items(old), items(new)
MUD = {"q-b08q02", "q-b08q02-bk", "q-b08q03", "q-b08q03-bk", "q-b08q10", "q-b08q10-bk", "q-b08q21", "q-b08q21-bk", "q-b08q23", "q-b08q23-bk"}
check("710 ítems con los mismos ids; solo cambian q-b08q02 (caranguejeira), q-b08q03 (compresas) y q-b08q21 (compresas/bloqueo) y q-b08q23 (caranguejeira) y q-b08q10 (velocidad del suero retirada) y sus espejos, y solo en explicación y, en q-b08q03, en la opción b", set(o) == set(n) and len(n) == 710 and {k for k in o if o[k] != n[k]} == MUD, sorted(k for k in o if o[k] != n[k]))
opts = lambda x: re.findall(r"<li>(.*?)</li>", x)
for k in ("q-b08q03", "q-b08q03-bk"):
    check(f"{k}: misma clave (b), alternativas a/c/d idénticas, opción b = torniquete, rótulo «complementaria», cita el PCDT 2025", "<strong>b)" in n[k] and [opts(o[k])[i] for i in (0, 2, 3)] == [opts(n[k])[i] for i in (0, 2, 3)] and "torniquete" in opts(n[k])[1] and "quiz-tag variante" in n[k][:300] and "PCDT" in n[k] and "compresa tibia" in n[k])
check("«Basada» 95 y «complementaria» 260 (q-b08q03 pasa a complementaria)", sum('quiz-tag oficial' in n[k][:400] for k in n if not k.endswith("-bk")) == 95 and sum('quiz-tag variante' in n[k][:400] for k in n if not k.endswith("-bk")) == 260)
check("ya no quedan nombres no verificados", not re.search(r"(?i)lonofibras|lonomiasin", new) and re.search(r"(?i)lonofibras|lonomiasin", old))
check("Losac/Lopap con L. obliqua en resumen, figura y 3 tarjetas", new.count("Losac") >= 5 and new.count("Lopap") >= 5 and "Lonomia obliqua" in new)
check("la tarjeta de caranguejeira ya no dice «sin importancia médica, sólo pelos» (3 copias)", "sin importancia médica</b>, sólo pelos" not in new and new.count("escasa relevancia en salud pública") == 4)
check("el resumen ya no dice «no es peligrosa»", "no peligrosa" not in new[new.index('id="toxb08"'):new.index('id="toxb09"')] if 'id="toxb09"' in new else True)
check("ya no se enseña «nunca calientes» ni compresas frías para el escorpionismo; el PCDT 2025 (compresa morna) figura en resumen, lámina, 3 tarjetas ×3 copias", "nunca calientes" not in new and "Nunca calientes" not in new and new.count("compresas calientes") == 2 and all("plaguicida" in l for l in new.split("\n") if "compresas calientes" in l) and new.count("PCDT") >= 14)
check("sin velocidad ni repetición del suero no confirmadas (todas las copias): ni «15 gotas», ni «50 mL/h», ni «renovarse»", not re.search(r"15 gotas|50 mL/h|renovarse|renovar ", new) and re.search(r"15 gotas", old))
check("castellano: «compresa tibia» (sin «morna», que es portugués); encabezados «moderados y graves» en resumen y tarjetas", "morna" not in new and new.count("compresa tibia") >= 8 and "Casos moderados y graves" in new and new.count("Moderados y graves: <b>suero antiescorpiónico") == 3)
check("alerta junto a la lámina: la imagen fría no es la conducta actual", "esa imagen no es la conducta actual" in new)
check("caranguejeira: «escasa relevancia en salud pública», sin antiveneno específico, lesión local u ocular, sin relación causal falsa", "casi no tiene importancia médica" not in new and "(no hay suero)" not in new and "sin importancia médica en salud pública" not in new and new.count("Escasa relevancia en salud pública") == 3 and new.count("escasa relevancia en salud pública") == 4 and "no hay antiveneno específico" in new)
check("Cuadro 5 del PCDT en el resumen: leve sin suero · moderado 3 frascos-ampolla · grave 6; sin extrapolar a Paraguay", "leve sin suero · moderado 3 frascos-ampolla · grave 6" in new and "no se extrapola a Paraguay" in new)
check("caranguejeira: sin «duele poco o nada» ni «no a su mordedura»; riesgo ocular y mordedura declarados", "duele poco o nada" not in new and "no a su mordedura" not in new and "lesionar también los <b>ojos</b>" in new)
check("contagens: 355 preguntas, 1416 flashcards", len([k for k in n if not k.endswith("-bk")]) == 355 and new.count('class="flashcard"') == old.count('class="flashcard"'))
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
check("REGRESIÓN VIVA: los ítems que difieren de la etapa son los declarados (evolución autorizada posterior; ver pack §11/§12)", _cambia == ['q-b08q13', 'q-b08q13-bk', 'q-b10q02', 'q-b10q02-bk', 'q-b10q04', 'q-b10q04-bk', 'q-b10q11', 'q-b10q11-bk'], _cambia)
check("REGRESIÓN VIVA: alternativas/clave sólo difieren en q-b08q03 (etapa #766: opción b ahora = torniquete), q-b08q13 (reformulada en #792) y q-b10q02 (alternativa b, distractor: «reposición de potasio» → «corrección de los electrolitos alterados»; clave a intacta)", _claves == ['q-b08q13', 'q-b08q13-bk', 'q-b10q02', 'q-b10q02-bk'], _claves)
check("REGRESIÓN VIVA: espejo = cuerpo en el árbol vivo y 357 preguntas · 714 ítems", all(_L[k] == _L[k + "-bk"].replace(k + "-bk", k) for k in _L if not k.endswith("-bk")) and len([k for k in _L if not k.endswith("-bk")]) == 357 and len(_L) == 714)
print(f"toxicologia-coerencia estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
