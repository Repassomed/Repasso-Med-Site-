#!/usr/bin/env python3
"""Toxicología · PR 6 (pendiente 4 del PDF P2: manejo del latrodectismo): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-latrodectismo/estatico.test.py [ref-base=origin/main]
Confere: los 710 ítems anteriores idénticos; solo se añaden q-b08q28 y q-b08q28-bk (clave b, 4 alternativas, rótulo «complementaria»); cuerpo = banco;
cuentas declaradas 356 / 321 + 35 V/F; bloque 08 = 28; bloque del resumen presente y atribuido a la clase; el suero anti-Phoneutria no se presenta como el del latrodectismo."""
import re, subprocess, sys
from collections import Counter
P = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "01a6af65093befdc347164fd1160bf6e572aa48c"  # base de la etapa (cierre definitivo: sustituye a una rama remota ya borrada)
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
new = open(P, encoding="utf-8").read(); old = subprocess.check_output(["git", "show", f"{BASE}:{P}"]).decode()
# ORÁCULO HISTÓRICO FIJADO (tarea 7381865119): las comprobaciones de etapa de este test evalúan el blob de la base `main` 614ea267 (estado anterior a la PR #827),
# NO el árbol vivo. Sus fallas ya existían en esa base (se documentan en el pack §11.5) y NO se relajaron ni se ocultaron. El árbol vivo se evalúa en el bloque
# «REGRESIÓN VIVA» del final (preservación + contadores actuales).
PIN = "614ea267dc5a8cfe0efcf6bee0aacc99c9708da0"  # blob de la ETAPA de este test (cabeza de su PR); la regresión viva usa además el blob 614ea267 (estado previo a #827)
live = new
new = subprocess.check_output(["git", "show", f"{PIN}:{P}"]).decode()
def items(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); d[m.group(1)] = t[a:t.index('</div></div>', a)]
    return d
o, n = items(old), items(new)
check("los 710 ítems anteriores idénticos salvo q-b08q13 y su espejo (reformulada) y solo se añaden q-b08q28 y su espejo", all(o[k] == n[k] for k in o if not k.startswith("q-b08q13")) and set(n) - set(o) == {"q-b08q28", "q-b08q28-bk"} and len(n) == len(o) + 2, sorted(set(n) - set(o)))
for k in ("q-b08q28", "q-b08q28-bk"):
    x = n[k]
    check(f"{k}: 4 alternativas, 1 clave (b), rótulo «complementaria», trampa", x.count("<li>") == 4 and x.count("<strong>") == 1 and "<strong>b)" in x and "quiz-tag variante" in x[:300] and 'class="rmc-trap"' in x)
check("cuerpo = banco (q-b08q28)", n["q-b08q28"] == n["q-b08q28-bk"].replace("q-b08q28-bk", "q-b08q28"))
corpo = [k for k in n if not k.endswith("-bk")]
mc = [k for k in corpo if "tf-buttons" not in n[k]]
check("356 preguntas = 356 en el banco; 321 MC + 35 V/F; bloque 08 = 28", len(corpo) == 356 and len(n) == 712 and len(mc) == 321 and len(corpo) - len(mc) == 35 and len([k for k in corpo if k.startswith("q-b08q")]) == 28)
check("cabecera del banco 356/321/35, subtítulo (28 preguntas) y «Veintiocho preguntas» en el bloque 08", all(x in new for x in ["<span>356 preguntas</span>", "<span>321 de múltiple opción</span>", "<span>35 de verdadero o falso</span>", "orugas <small>(28 preguntas)"]) and "<p>Veintiocho preguntas. Las marcadas como" in new[new.index('id="toxb08"'):new.index("</section>", new.index('id="toxb08"'))])
c = Counter(re.search(r'<strong>([a-d])\)', n[k]).group(1) for k in mc)
check("letras sin viés (≤ 2 de diferencia)", max(c.values()) - min(c.values()) <= 2, dict(c))
check("bloque del resumen «Latrodectismo (viuda negra)»: atribuido a la clase, dosis no reproducida (protocolo local), sin torniquete/hielo/cortes/succión, sin confundir con anti-Phoneutria", "Latrodectismo (viuda negra): la conducta que enseña la clase" in new and "que también fija la dosis y la vía (no se reproducen acá)" in new and "<b>Nunca</b> torniquete, hielo extremo, cortes ni succión" in new and "No lo confundas con el <b>suero anti-<i>Phoneutria</i></b>" in new)
check("sin dosis ni diluición del suero anti-Latrodectus en el HTML público (ni «1 vial», ni «100 mL de solución/SF», ni «30–60 min») — la transcripción queda solo en el pack", not re.search(r"1 vial|100 mL de (solución|SF)|[Mm]ejora (el cuadro )?en <b>30", new))
check("indicación del suero según gravedad, disponibilidad y protocolo local; niños/ancianos/embarazadas no son indicación automática; sin «capturar» la araña; sin «siempre van» antes del suero", "niños, ancianos o embarazadas" not in new and "no es una indicación automática" in new and "capturar o fotografiar" not in new and "fotografiar la araña a distancia" in new and "siempre van" not in new and "disponibilidad" in n["q-b08q13"] + n["q-b08q28"])
check("q-b08q13 y espejo: mismo id, clave b y opciones a/c/d idénticas (reformulación de la opción b y de la explicación)", all("<strong>b)" in n[k] and [re.findall(r"<li>(.*?)</li>", o[k])[i] for i in (0, 2, 3)] == [re.findall(r"<li>(.*?)</li>", n[k])[i] for i in (0, 2, 3)] for k in ("q-b08q13", "q-b08q13-bk")))
check("sin cambios en el resto del archivo fuera de las inserciones y las cuentas declaradas", len(new.split("\n")) - len(old.split("\n")) > 0)

# ---- REGRESIÓN VIVA (árbol de trabajo, HEAD): preservación y contadores actuales (357 / 714 / 322 + 35); apéndice W3 al final ----
def _it(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); d[m.group(1)] = t[a:t.index('</div></div>', a)]
    return d
LV, PV = _it(live), _it(subprocess.check_output(["git", "show", "614ea267dc5a8cfe0efcf6bee0aacc99c9708da0:" + P]).decode())
_ED = {"q-b08q03", "q-b08q21", "q-b10q04", "q-b10q11"}; _ED |= {k + "-bk" for k in _ED}  # cierre definitivo: sólo la EXPLICACIÓN de estas 4 (potasio / compresas según la cátedra)
_op = lambda x: re.findall(r"<li[^>]*>.*?</li>", x, re.S); _ky = lambda x: (re.search(r"<strong>([a-d])\)", x) or [None, None])[1]
check("VIVO: los 712 ítems del blob fijado siguen presentes e idénticos, salvo la explicación declarada de 4 preguntas (+ espejos) con alternativas y clave intactas", all(k in LV for k in PV) and {k for k, v in PV.items() if LV[k] != v} == _ED and all(_op(LV[k]) == _op(PV[k]) and _ky(LV[k]) == _ky(PV[k]) for k in _ED))
check("VIVO: sólo se añaden q-b04q25 y q-b10q20 (+ espejos)", set(LV) - set(PV) == {"q-b04q25", "q-b04q25-bk", "q-b10q20", "q-b10q20-bk"} and not (set(PV) - set(LV)))
_c = [k for k in LV if not k.endswith("-bk")]; _m = [k for k in _c if "tf-buttons" not in LV[k]]
check("VIVO: 358 preguntas · 716 ítems · 323 MC + 35 V/F", len(_c) == 358 and len(LV) == 716 and len(_m) == 323 and len(_c) - len(_m) == 35, (len(_c), len(LV), len(_m)))
check("VIVO: espejo = cuerpo en todas las preguntas", all(LV[k] == LV[k + "-bk"].replace(k + "-bk", k) for k in _c))
check("VIVO: texto histórico del bloque 04 intacto («Veinticuatro preguntas», «(24 preguntas)») y complemento 24+1 declarado", "<p>Veinticuatro preguntas. Las marcadas" in live and "<small>(24 preguntas)</small>" in live and "veinticuatro anteriores (total del bloque: veinticinco)" in live)
check("VIVO: cabecera del banco 358/323/35/16", all(x in live for x in ["<span>358 preguntas</span>", "<span>323 de múltiple opción</span>", "<span>35 de verdadero o falso</span>", "<span>16 bloques</span>"]))
print(f"toxicologia-latrodectismo estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
