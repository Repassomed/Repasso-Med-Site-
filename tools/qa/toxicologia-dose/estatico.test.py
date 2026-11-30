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
new = open(P, encoding="utf-8").read(); old = subprocess.check_output(["git", "show", f"{BASE}:{P}"]).decode()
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
print(f"toxicologia-dose estático: {ok} OK · {fail} FALHA"); sys.exit(1 if fail else 0)
