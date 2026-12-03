#!/usr/bin/env python3
"""Toxicología · cierre documental de vínculos (tarea 7364329089): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-fechamento/estatico.test.py   (el argumento de base ya no se usa: los oráculos de etapa están fijados en d1499bd8)
Confere: (1) [oráculo de etapa, blob fijado d1499bd8] el HTML de esa etapa tiene la huella esperada; (2) [oráculo de etapa] 356 preguntas / 712 ítems / 321 MC + 35 V/F; árbol vivo: nada del estado #812 se perdió;
(3) cada id citado en el pack §10 existe con la clave esperada (leída del HTML); (4) el pack ya no vincula F04 Q11 a q-b05q17 ni W3 Q18 a q-b04q22;
(5) q-b08q14 conserva la clave c (cambio b→c autorizado) y el espejo coincide con el cuerpo en todas las preguntas;
(6) el §10 del pack: ids de Drive exactos, secciones 10.0–10.7, F04 con la grafía correcta, y el §10.5 sin referencias clínicas externas.
LÍMITES (deliberados): este test NO verifica la fuente original (fotos/slides), NO valida equivalencia semántica entre preguntas y NO valida corrección clínica;
sólo comprueba consistencia mecánica entre el HTML, el pack y los ids citados. Esos juicios están en el pack §10 y dependen de la lectura humana de las fuentes."""
import re, subprocess, sys, html
H = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
PK = "coordination/source-packs/toxicologia-fotos-provas-2026-11-v1.md"
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
# Oráculos HISTÓRICOS de esa etapa (#812): sólo estos DOS se evalúan sobre el blob fijado de la rama que cerró la etapa (d1499bd8), porque el
# árbol vivo evoluciona en etapas posteriores (ver lacunas-integradoras.test.py): (1) HTML idéntico (huella sha256) y (2) cuentas 356/712/321+35.
# Todo lo demás (espejo = cuerpo, claves, fragmentos, pack §10) se sigue evaluando sobre el árbol VIVO, sin relajar nada.
PIN = "d1499bd861d1609b17be2fd6fe0af1571bb735ce"
import hashlib
pin = subprocess.check_output(["git", "show", f"{PIN}:{H}"])
check("HTML de la etapa #812 (blob fijado) con huella sha256 esperada (sin cambios de contenido en esa etapa)", hashlib.sha256(pin).hexdigest() == "95e8f44f7036d645974577e43ba5f555861b1d1aa446161583a4b1d05d5310a8")
def items(t):
    D = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); D[m.group(1)] = t[a:t.index('</div></div>', a)]
    return D
DP = items(pin.decode()); corpoP = [k for k in DP if not k.endswith("-bk")]; mcP = [k for k in corpoP if "tf-buttons" not in DP[k]]
check("356 preguntas / 712 ítems / 321 MC + 35 V/F (estado #812, blob fijado)", len(corpoP) == 356 and len(DP) == 712 and len(mcP) == 321 and len(corpoP) - len(mcP) == 35, (len(corpoP), len(DP), len(mcP)))
new = open(H, encoding="utf-8").read()
D = items(new)
corpo = [k for k in D if not k.endswith("-bk")]
# Cierre definitivo (rama tox-fechamento-definitivo): sólo estas 4 preguntas (+ espejos) tienen texto de EXPLICACIÓN ajustado
# (potasio sin reposición automática). Se exige clave idéntica; alternativas idénticas salvo la b (distractor) de q-b10q02.
EDITADOS = {"q-b10q02", "q-b10q04", "q-b10q11"}
EDITADOS |= {k + "-bk" for k in EDITADOS}
def _opts(t): return re.findall(r"<li[^>]*>.*?</li>", t, re.S)
def _key(t):
    m = re.search(r"<strong>([a-d])\)", t); return m.group(1) if m else None
check("árbol vivo: todo ítem del estado #812 sigue presente; sólo q-b10q02/q-b10q04/q-b10q11 (+ espejos) cambian; claves idénticas, alternativas idénticas salvo la b de q-b10q02", all(k in D for k in DP) and {k for k, v in DP.items() if D[k] != v} == EDITADOS and all(_key(D[k]) == _key(DP[k]) and ((_opts(D[k])[:1] + _opts(D[k])[2:] == _opts(DP[k])[:1] + _opts(DP[k])[2:]) if k.startswith('q-b10q02') else _opts(D[k]) == _opts(DP[k])) for k in EDITADOS))
check("espejo = cuerpo en todas las preguntas (árbol vivo)", all(D[k] == D[k + "-bk"].replace(k + "-bk", k) for k in corpo))
def clave(k):
    m = re.search(r"<strong>([a-d])\)", D[k]); return m.group(1) if m else None
def txt(k): return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", D[k])))
esperado = {  # id: (clave, fragmento del enunciado/respuesta)
 "q-b07q03": ("d", "Perfil glucémico y amilasas"), "q-b04q14": ("c", "Al menos 20 minutos con abundante agua tibia"),
 "q-b04q19": ("c", "Eritema leve que cede"), "q-b04q22": ("a", "Endoscopía digestiva alta"), "q-b05q17": (None, "absorben por todas las vías"),
 "q-b07q08": ("a", "Incisión en el lugar"), "q-b16q01": ("b", "Flumazenil"), "q-b02q01": ("b", "boca a boca"), "q-b02q26": ("a", "broncoscopia"),
 "q-b10q17": ("d", "convallaria o lirio del valle"), "q-b10q04": ("c", "anticuerpos antidigoxina"), "q-b10q05": ("d", "anticuerpos antidigoxina"),
 "q-b08q14": ("c", "10 ampollas"),
}
for k, (c, frag) in esperado.items():
    check(f"{k}: existe, clave {c or '(sin comprobar)'}, contiene «{frag}»", k in D and (c is None or clave(k) == c) and frag.lower() in txt(k).lower(), (clave(k) if k in D else "ausente"))
pk = open(PK, encoding="utf-8").read()
pre = pk[: pk.index("## 10.")]
fila64 = [l for l in pre.splitlines() if "F04 Q11" in l and l.startswith("|")]
fila67 = [l for l in pre.splitlines() if "W3 Q18" in l and l.startswith("|")]
check("F04 Q11 vinculado a q-b07q03 y no a q-b05q17 como cobertura vigente", fila64 and "`q-b07q03`" in fila64[0] and "| `q-b05q17` |" not in fila64[0])
check("W3 Q18 vinculado a q-b04q14/q-b04q19 con cobertura PARCIAL; q-b04q22 sólo como vínculo retirado", fila67 and "`q-b04q14`" in fila67[0] and "`q-b04q19`" in fila67[0] and "PARCIAL" in fila67[0] and "no cubre este caso" in fila67[0])
sec = pk[pk.index("## 10."):]
for t in ("10.0", "10.1", "10.2", "10.3", "10.4", "10.5", "10.6", "10.7"):
    check(f"§{t} presente", f"### {t}" in sec)
check("pack: no se declara cobertura integral de W3 Q18", "No se declara cobertura integral" in sec)
for nombre, did in (("F03", "1-vEJ5l1KmA40ycXxDXNjrn4_BVmAte1T"), ("F04", "178pEjljHrLKSOWyHes718PnUpgK8-VGr"), ("F07", "1a_QqvJJ7J5uPcT3avly1BsRLpxNjnL27"), ("F08", "1NIGmN-aPrEuTBvdg-9dFlovD0c5S3tJa"), ("W1", "1S1C_W1UwMhXnPhbh46TM7n-IWRUBpk17"), ("W3", "1aqjkXZYKdMKUszp2jy0Hoz6P2XhPaakJ"), ("Clase 8", "1oXBbTNR7rfoUYTyUCFF6XUokafhm_V-e")):
    check(f"§10.0 cita el id de Drive exacto de {nombre}", did in sec)
check("grafía errónea del id de F04 sólo aparece como corrección explícita", sec.count("178pEljH") == 1 and "error de transcripción" in sec)
s105 = sec[sec.index("### 10.5"): sec.index("### 10.6")]
check("§10.5 sin atribución clínica externa (PCDT, gov.br, Butantan, bula, Ministerio)", not any(x in s105 for x in ("PCDT", "gov.br", "Butantan", "bula", "Ministerio")) and "pendiente" in s105.lower() and "fuente permitida" in s105)
check("§10.2 y §10.4: cobertura parcial por composición, sin llamarla duplicata", all("parcial por composición" in sec[sec.index(h): sec.index(h) + 220].lower() for h in ("### 10.2", "### 10.4")))
check("§10.7 declara que el test no valida fuente ni equivalencia", "No verifica la fuente original" in sec)
print(f"{ok}/{ok+fail} verificaciones"); sys.exit(1 if fail else 0)
