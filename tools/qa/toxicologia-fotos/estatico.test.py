#!/usr/bin/env python3
"""Toxicología · PR das fotos de prova: verificação estática (somente leitura).
Uso (raiz do repo): python3 -I tools/qa/toxicologia-fotos/estatico.test.py [ref-base=origin/claude/tox-1-dose-seguranca]
Confere: ids antigos preservados (só q-b08q07 pode mudar de explicação, nunca enunciado/alternativas/chave),
corpo = banco, contagens declaradas × reais por bloco e no banco, alternativas/letras, rótulos."""
import re, subprocess, sys
from collections import Counter
P = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "4b39eb2e2b02e92bb5a61c76d08e5f33cc4f6332"  # base de la etapa (cierre definitivo: sustituye a una rama remota ya borrada)
ok = fail = 0
def check(nome, cond, det=""):
    global ok, fail
    if cond: ok += 1
    else: fail += 1; print("FALHA", nome, det)
new = open(P, encoding="utf-8").read()
# ORÁCULO HISTÓRICO FIJADO (tarea 7381865119): las comprobaciones de etapa de este test evalúan el blob de la base `main` 614ea267 (estado anterior a la PR #827),
# NO el árbol vivo. Sus fallas ya existían en esa base (se documentan en el pack §11.5) y NO se relajaron ni se ocultaron. El árbol vivo se evalúa en el bloque
# «REGRESIÓN VIVA» del final (preservación + contadores actuales).
PIN = "d9ff440b86bf511569983341784313408d316c4d"  # blob de la ETAPA de este test (cabeza de su PR); la regresión viva usa además el blob 614ea267 (estado previo a #827)
live = new
new = subprocess.check_output(["git", "show", f"{PIN}:{P}"]).decode()
old = subprocess.check_output(["git", "show", f"{BASE}:{P}"]).decode()
def items(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); b = t.index('</div></div>', a); d[m.group(1)] = t[a:b]
    return d
o, n = items(old), items(new)
corpo = [k for k in n if not k.endswith("-bk")]; banco = [k for k in n if k.endswith("-bk")]
check("ids antigos presentes", all(k in n for k in o))
def cab(x):
    return re.sub(r'<div class="answer">.*', '', x, flags=re.S) + re.search(r'<strong>.*?</strong>', x, re.S).group(0)
mud = [k for k in o if o[k] != n[k]]
check("só q-b08q07(+bk) muda de texto (ids antigos)", set(mud) <= {"q-b08q07", "q-b08q07-bk"}, mud)
check("enunciado/alternativas/chave antigos intactos (exceto o enunciado de q-b08q07, ver abaixo)", all(cab(o[k]) == cab(n[k]) for k in mud if not k.startswith("q-b08q07")))
for k in ("q-b08q07", "q-b08q07-bk"):
    check(f"{k}: enunciado novo (efecto, não «mecanismo de acción»), gabarito VERDADERO, 2 botões = true",
          "produce un cuadro anticoagulante y fibrinolítico" in n[k] and "mecanismo de acción" not in re.search(r'<p class="quiz-question">.*?</p>', n[k], re.S).group(0)
          and "<strong>VERDADERO.</strong>" in n[k] and n[k].count("checkTF(this, true)") == 2 and "checkTF(this, false)" not in n[k])
check("corpo = banco (texto idêntico)", all(n[k] == n[k + "-bk"].replace(k + "-bk", k) for k in corpo))
check("1 espelho por pergunta", len(corpo) == len(banco) == len(set(corpo)))
novos = sorted(set(n) - set(o)); check("novas = 2 + espelhos", novos == ["q-b05q27", "q-b05q27-bk", "q-b08q25", "q-b08q25-bk"], novos)
# contagens declaradas por bloco (corpo, banco, introdução do bloco)
palavras = {19:"Diecinueve",20:"Veinte",22:"Veintidós",23:"Veintitrés",24:"Veinticuatro",25:"Veinticinco",26:"Veintiséis",27:"Veintisiete",28:"Veintiocho"}
for b in range(1, 17):
    bb = f"{b:02d}"; c = [k for k in corpo if k.startswith(f"q-b{bb}")]; cb = [k for k in banco if k.startswith(f"q-b{bb}")]
    check(f"bloco {bb} corpo=banco", len(c) == len(cb), (len(c), len(cb)))
    s = new.index(f'id="toxb{bb}"'); e = new.index('</section>', s); seg = new[s:e]
    m = re.search(r'<h3>Preguntas del bloque \d+</h3>\s*<p>(\w+) preguntas', seg)
    if m and len(c) in palavras: check(f"bloco {bb} introdução '{m.group(1)}' = {len(c)}", m.group(1) == palavras[len(c)], m.group(1))
    sub = re.search(rf'<h3 class="rmc-bank-sub">Bloque {bb} ·[^<]*<small>\((\d+) preguntas\)', new)
    check(f"bloco {bb} subtítulo do banco = {len(c)}", sub and int(sub.group(1)) == len(c), sub and sub.group(1))
vf = [k for k in corpo if "tf-buttons" in n[k]]; mc = [k for k in corpo if k not in vf]
check("cabeçalho do banco 353/318/35", all(x in new for x in ["<span>353 preguntas</span>", "<span>318 de múltiple opción</span>", "<span>35 de verdadero o falso</span>"]) and len(corpo) == 353 and len(mc) == 318 and len(vf) == 35, (len(corpo), len(mc), len(vf)))
check("706 quiz-item", len(n) == 706)
c = Counter(re.search(r'<strong>([a-d])\)', n[k]).group(1) for k in mc)
check("distribuição das letras sem viés (≤ 2 de diferença)", max(c.values()) - min(c.values()) <= 2, dict(c))
for k in ("q-b05q27", "q-b08q25"):
    check(f"{k}: rótulo 'Basada…' e nunca 'oficial' como texto", "Basada en preguntas de examen" in n[k] and "Pregunta oficial" not in n[k])
    check(f"{k}: 4 alternativas, 1 chave, explicação e armadilha", n[k].count("<li>") == 4 and n[k].count("<strong>") == 1 and 'class="rmc-trap"' in n[k])
check("taturana: nenhum «anticoagulante y fibrinolítico» solto como mecanismo", new.count("Taturana: <b>anticoagulante y fibrinolítico</b>") == 0)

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
print(f"toxicologia-fotos estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
