#!/usr/bin/env python3
"""Toxicología · PR 1 (seguridad terapéutica): dosis del suero antilonómico y pronóstico. Estático, solo lectura.
Uso (raíz del repo): python3 -I tools/qa/toxicologia-dose/estatico.test.py [ref-base=origin/main]
Confere: la matéria ya no presenta 5/10/20 como conducta ni la frase «recuperación completa / mortalidad 15–20 %»; la dosis oficial (leve sin suero · moderado 5 · grave 10)
está en el resumen, 3 tarjetas y q-b08q14 (+ banco); q-b08q14 conserva id, alternativas, rótulo y espejo y pasa a la clave c; ningún otro ítem cambia; contagens iguales."""
import re, subprocess, sys
P = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
BASE = sys.argv[1] if len(sys.argv) > 1 else "origin/main"
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
# ORÁCULO DE ETAPA (cierre definitivo de Toxicología): este test describe el estado de SU etapa; el árbol vivo evolucionó por etapas
# posteriores autorizadas. Se fijan los dos blobs de la etapa (base y cabeza) y el árbol vivo se evalúa aparte, en el bloque «REGRESIÓN VIVA».
PIN_BASE = "224f369781679825a24fdc75288e1d60f90ba836"; PIN_HEAD = "4b39eb2e2b02e92bb5a61c76d08e5f33cc4f6332"
new = subprocess.check_output(["git", "show", f"{PIN_HEAD}:{P}"]).decode(); old = subprocess.check_output(["git", "show", f"{PIN_BASE}:{P}"]).decode()
def items(t):
    d = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); d[m.group(1)] = t[a:t.index('</div></div>', a)]
    return d
o, n = items(old), items(new)
check("mismos ids y mismo total", set(o) == set(n) and len(n) == len(o) == 702, (len(o), len(n)))
mud = sorted(k for k in o if o[k] != n[k])
check("solo cambian q-b08q14 y su espejo", mud == ["q-b08q14", "q-b08q14-bk"], mud)
opts = lambda x: re.search(r'<ul class="options">.*?</ul>', x, re.S).group(0)
tag = lambda x: re.search(r'<span class="quiz-tag [^"]+">[^<]*</span>', x).group(0)
for k in ("q-b08q14", "q-b08q14-bk"):
    check(f"{k}: alternativas y rótulo intactos, clave c (10 ampollas), enunciado oficial", opts(o[k]) == opts(n[k]) and tag(o[k]) == tag(n[k]) and "<strong>c) 10 ampollas.</strong>" in n[k] and "Según el Ministerio de Salud de Brasil y la bula del Butantan" in n[k])
check("q-b08q14: cuerpo = banco", n["q-b08q14"] == n["q-b08q14-bk"].replace("q-b08q14-bk", "q-b08q14"))
check("la escala 5/10/20 ya no es conducta: sin «grave 20», «Leve 5 · moderada 10», «veinte ampollas», «20</b>. IV lenta»", all(x not in new for x in ["grave 20", "Leve 5 · moderada 10", "veinte ampollas", "<b>20</b>. IV lenta", "Leve</b> (sangrado cutáneo) <b>5 ampollas"]))
check("«20 ampollas» sólo como alternativa b de q-b08q14 (+banco) y su explicación", new.count("20 ampollas") == 4, new.count("20 ampollas"))
check("dosis oficial rotulada en resumen + 3 tarjetas + 2 explicaciones", new.count("leve, sin antiveneno") == 6 and new.count("moderado, 5 ampollas") == 6 and new.count("grave, 10 ampollas") == 6, (new.count("leve, sin antiveneno"), new.count("moderado, 5 ampollas")))
check("la divergencia del slide de la Clase 8 se avisa como pendiente y no como conducta", new.count("pendiente de verificación y no debe usarse como conducta") == 6)
check("pronóstico sin cifras absolutas", all(x not in new for x in ["la recuperación es completa; sin tratamiento", "recuperación rápida y completa", "la mortalidad alcanza el 15–20 %", "mortalidad de 15–20 %", "Sin tratamiento: mortalidad 15–20 %"]) and new.count("más eficaz cuanto antes") == 5 and "cuanto antes se administra el suero, más eficaz es" in new)
check("la lámina del bloque 08 ya no promete tabla de dosis", "tabla de dosis del pie" not in new and "dosis del suero antilonómico por gravedad" not in new)
check("contagens declaradas intactas (351 / 316 / 35 y bloques)", all(x in new for x in ["<span>351 preguntas</span>", "<span>316 de múltiple opción</span>", "<span>35 de verdadero o falso</span>"]))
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
check("REGRESIÓN VIVA: los ítems que difieren de la etapa son los declarados (evolución autorizada posterior; ver pack §11/§12)", _cambia == ['q-b01q05', 'q-b01q05-bk', 'q-b03q07', 'q-b03q07-bk', 'q-b05q19', 'q-b05q19-bk', 'q-b08q02', 'q-b08q02-bk', 'q-b08q03', 'q-b08q03-bk', 'q-b08q07', 'q-b08q07-bk', 'q-b08q10', 'q-b08q10-bk', 'q-b08q13', 'q-b08q13-bk', 'q-b08q21', 'q-b08q21-bk', 'q-b08q23', 'q-b08q23-bk', 'q-b10q02', 'q-b10q02-bk', 'q-b10q04', 'q-b10q04-bk', 'q-b10q11', 'q-b10q11-bk'], _cambia)
check("REGRESIÓN VIVA: alternativas/clave sólo difieren en q-b08q03 (etapa #766: opción b ahora = torniquete), q-b08q13 (reformulada en #792) y q-b10q02 (alternativa b, distractor: «reposición de potasio» → «corrección de los electrolitos alterados»; clave a intacta)", _claves == ['q-b08q03', 'q-b08q03-bk', 'q-b08q13', 'q-b08q13-bk', 'q-b10q02', 'q-b10q02-bk'], _claves)
check("REGRESIÓN VIVA: espejo = cuerpo en el árbol vivo y 357 preguntas · 714 ítems", all(_L[k] == _L[k + "-bk"].replace(k + "-bk", k) for k in _L if not k.endswith("-bk")) and len([k for k in _L if not k.endswith("-bk")]) == 357 and len(_L) == 714)
print(f"toxicologia-dose estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
