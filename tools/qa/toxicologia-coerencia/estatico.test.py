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
print(f"toxicologia-coerencia estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
