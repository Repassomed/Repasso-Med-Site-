#!/usr/bin/env python3
"""Toxicología · lagunas integradoras (tarea 7365938656): verificación estática, solo lectura.
Uso: python3 -I tools/qa/toxicologia-fechamento/lacunas-integradoras.test.py [ref-base=d1499bd861d1609b17be2fd6fe0af1571bb735ce]
Confere: (1) los 712 ítems de la base son byte a byte idénticos en el árbol actual; (2) hay exactamente 1 pregunta nueva
(q-b04q25) con su espejo -bk, idénticas al espejo, con rótulo «Basada en preguntas de examen», clave esperada y sin ids duplicados;
(3) cuentas 357/714/322 MC + 35 V/F y los textos declarados (bloques 04 y 10, subtítulos del banco, contadores); (4) el resumen enseña ANTES lo que la
pregunta cobra (cinco pasos de la quemadura cutánea) y q-b10q20 NO existe (F08 caso 17 queda pendiente; el resumen sólo gana la conducta de la convallaria); (5) las claves de las preguntas vinculadas siguen intactas;
(6) sin URLs ni fuentes externas en lo agregado; (7) el pack §11 documenta las cuatro decisiones y el delta de inventario.
LÍMITES: no verifica la fuente original (Drive), ni la corrección clínica, ni que el juicio de duplicata sea acertado: eso está en el pack §11 y exige lectura humana."""
import re, subprocess, sys, html
H = "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html"
PK = "coordination/source-packs/toxicologia-fotos-provas-2026-11-v1.md"
BASE = sys.argv[1] if len(sys.argv) > 1 else "d1499bd861d1609b17be2fd6fe0af1571bb735ce"
ok = fail = 0
def check(n, c, d=""):
    global ok, fail
    if c: ok += 1
    else: fail += 1; print("FALHA", n, d)
def items(t):
    D = {}
    for m in re.finditer(r'<div class="quiz-item" id="([^"]+)">', t):
        a = m.start(); D[m.group(1)] = t[a:t.index('</div></div>', a)]
    return D
new = open(H, encoding="utf-8").read(); old = subprocess.check_output(["git", "show", f"{BASE}:{H}"]).decode()
N, O = items(new), items(old)
check("sin ids duplicados", len(re.findall(r'<div class="quiz-item" id="', new)) == len(N))
check("los 712 ítems de la base siguen presentes e idénticos byte a byte", len(O) == 712 and all(N.get(k) == v for k, v in O.items()))
nuevos = sorted(set(N) - set(O))
check("exactamente 2 ítems nuevos: q-b04q25 + espejo (y ninguna q-b10q20)", nuevos == ["q-b04q25", "q-b04q25-bk"] and "q-b10q20" not in N, nuevos)
corpo = [k for k in N if not k.endswith("-bk")]; mc = [k for k in corpo if "tf-buttons" not in N[k]]
check("357 preguntas / 714 ítems / 322 MC + 35 V/F", len(corpo) == 357 and len(N) == 714 and len(mc) == 322 and len(corpo) - len(mc) == 35, (len(corpo), len(N), len(mc)))
check("espejo = cuerpo en todas las preguntas", all(N[k] == N[k + "-bk"].replace(k + "-bk", k) for k in corpo))
def clave(k):
    m = re.search(r"<strong>([a-d])\)", N[k]); return m.group(1) if m else None
def txt(k): return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", N[k])))
k, c = "q-b04q25", "b"
check("q-b04q25: clave b, rótulo «Basada en preguntas de examen» y datos del enunciado", clave(k) == c and 'quiz-tag oficial">Basada en preguntas de examen' in N[k] and all(f.lower() in txt(k).lower() for f in ("42 años", "fábrica artesanal", "ambas piernas", "no menos de 20 minutos")), clave(k))
check("q-b04q25: enunciado sin negritas ni tamaños (sin pistas de formato) y respuestas con las cuatro alternativas completas y ninguna negrita en las opciones", "<b>" not in re.search(r"<p class=\"quiz-question\">.*?</p>", N[k], re.S).group(0).replace('<span class="quiz-tag oficial">',"") and "<b>" not in "".join(re.findall(r"<li>.*?</li>", N[k])))
check("q-b04q25: cuatro alternativas, un solo botón de respuesta", len(re.findall(r"<li>[a-d]\)", N[k])) == 4 and N[k].count("reveal-btn") == 1)
check("q-b04q25: «oficial» sólo aparece en la clase CSS del rótulo", N[k].count("oficial") == 1 and "Pregunta oficial" not in N[k])
check("q-b04q25: sin texto de bastidor para el alumno (prueba abierta, foto, reconstrucción)", not re.search(r"abierta|la foto|reconstru|en la prueba", txt(k), re.I))
ops = [len(m) for m in re.findall(r"<li>[a-d]\) (.*?)</li>", N[k])]
check("q-b04q25: la alternativa correcta no supera en más de 10 % a la más larga de las otras (pista de longitud 8-A.6-D)", ops[1] <= 1.10 * max(ops[0], ops[2], ops[3]), ops)
# claves preservadas (idénticas a la base por el 1.º check; se re-declaran por claridad)
for k, c in (("q-b04q14", "c"), ("q-b04q19", "c"), ("q-b04q22", "a"), ("q-b10q04", "c"), ("q-b10q05", "d"), ("q-b10q17", "d"), ("q-b08q14", "c"), ("q-b07q03", "d")):
    check(f"{k}: clave {c} preservada", clave(k) == c, clave(k))
# textos declarados
check("bloque 04: introducción «Veinticinco preguntas»; banco: bloque 04 sigue con (24 preguntas) y el 25.º espejo va al FINAL del banco como «(1 pregunta)»", "<p>Veinticinco preguntas. Las marcadas como <b>basadas en preguntas de examen</b> reproducen" in new and "Bloque 04 · Productos de uso doméstico <small>(24 preguntas)</small>" in new and "Veinticuatro preguntas. Las marcadas" not in new and new.index('id="q-b04q25-bk"') > new.index('id="q-b16q19-bk"') and "Bloque 04 · Productos de uso doméstico (continuación) <small>(1 pregunta)</small>" in new)
check("bloque 10 sin cambio de contador: «Diecinueve preguntas construidas…» y «(19 preguntas)»", "<p>Diecinueve preguntas construidas sobre el contenido de la cátedra y la literatura de referencia.</p>\n<div class=\"quiz-item\" id=\"q-b10q01\">" in new and "Bloque 10 · Plantas tóxicas <small>(19 preguntas)</small>" in new)
check("contadores generales 357 / 322 / 35 / 16 bloques", all(x in new for x in ("<span>357 preguntas</span>", "<span>322 de múltiple opción</span>", "<span>35 de verdadero o falso</span>", "<span>16 bloques</span>")) and "<span>356 preguntas</span>" not in new and "<span>358 preguntas</span>" not in new)
# enseñar antes de cobrar (posiciones en el archivo)
FIN04 = "<h4>Cloro ingerido: el árbol de las 2 horas</h4>"
p_res04 = new.index("Quemadura cutánea por cloro: la secuencia completa</div>"); p_q04 = new.index('id="q-b04q25"')
sec = new[p_res04:new.index(FIN04)]
check("bloque 04: la secuencia de cinco pasos está en el resumen, antes de la pregunta", p_res04 < p_q04 and all(f">Paso 0{i}</span>" in sec for i in range(1, 6)))
check("bloque 04: dermatología es paso posterior al lavado y NO está dentro de los criterios de urgencia", "interconsulta con dermatología</b>; no es un criterio de urgencia" in sec and "cloro industrial concentrado</b>.</span>" in sec)
check("bloque 04: el resumen enseña no neutralizar, sin jabón fuerte, secar sin frotar, criterios de consulta urgente y evaluación de gravedad que decide el paso siguiente", all(f in sec for f in ("neutralizar", "jabón fuerte", "sin frotar", "cloro industrial concentrado", "cara, genitales o manos", "decide si se sigue con el paso 04 o se pasa directo al 05")))
check("bloque 04: ABCDE primero si hay compromiso general o de la vía aérea (Clase 4.2)", "ABCDE" in sec and "no al tóxico" in sec)
check("bloque 04: sin sulfadiazina ni fármacos/dosis; declara que la lámina no da esquema para la lesión extensa, profunda o abierta", "sulfadiazina" not in sec.lower() and "no da fármacos, dosis ni esquema" in sec)
check("bloque 04: dos cifras de la cátedra declaradas (15–30 min / ≥ 20 min tibia); q-b04q14 intacta", "15–30 minutos con agua corriente" in sec and "no menos de 20 minutos con agua tibia (30 °C)" in sec)
MARC = '<div style="margin:.8em 0"><b>La conducta en la convallaria (lirio del valle), según la cátedra:</b>'
p_res10 = new.index(MARC); par10 = new[p_res10:new.index("</div>\n", p_res10)]
check("bloque 10: conducta de la cátedra para la convallaria (hidratación, trastornos electrolíticos comprobados, arritmias, antidigoxina si grave)", all(f in par10 for f in ("hidratación", "trastornos electrolíticos que se comprueben", "si la toxicidad es grave")))
check("bloque 10: SIN reposición automática/genérica de potasio en lo agregado (sólo la negación explícita)", "se repone" not in par10.lower() and "reposición automática de potasio" in par10 and par10.lower().count("potasio") == 1 and "no una reposición automática" in par10)
check("el resumen de plantas tóxicas se mantiene entero (bloque 10 con 19 preguntas)", all(f'id="q-b10q{i:02d}"' in new for i in range(1, 20)))
# el resumen agregado es invisible para el índice de los traços (sin p, li, h2–h5, table, figure, blockquote)
SUBRE = re.compile(r"<(p|li|h[2-5]|table|figure|blockquote)[\s>]")
check("resumen agregado (bloque 04 y 10) sin elementos que cuentan para el índice de traços", not SUBRE.search(sec) and not SUBRE.search(par10))
# desplazamiento estructural medido con el mismo criterio del motor (tag + 48 primeros caracteres por <section id>)
from html.parser import HTMLParser
class Lst(HTMLParser):
    SUB = {"p", "li", "h2", "h3", "h4", "h5", "table", "figure", "blockquote"}
    VOID = {"br", "img", "hr", "input", "meta", "link"}
    def __init__(s): super().__init__(); s.cur = []; s.secs = {}; s.stack = []; s.open = []
    def handle_starttag(s, tag, attrs):
        a = dict(attrs)
        if tag == "section" and a.get("id"): s.cur.append(a["id"]); s.secs[a["id"]] = []
        if tag in s.SUB and s.cur:
            it = [tag, ""]; s.secs[s.cur[-1]].append(it); s.open.append((tag, it))
    def handle_endtag(s, tag):
        if tag == "section" and s.cur: s.cur.pop()
        if s.open and s.open[-1][0] == tag: s.open.pop()
    def handle_data(s, d):
        for _, it in s.open: it[1] += d
def secs(x):
    p = Lst(); p.feed(x); return {k: [e[0] + ":" + re.sub(r"\s+", " ", e[1]).strip()[:48] for e in v] for k, v in p.secs.items()}
SO, SN = secs(old), secs(new)
cambiadas = {k for k in SO if SO[k] != SN.get(k)}
check("sólo cambian de estructura las secciones toxb04 y bancotox (toxb10 y las demás idénticas)", cambiadas <= {"toxb04", "bancotox"} and cambiadas == {"toxb04", "bancotox"}, sorted(cambiadas))
check("bancotox: la lista anterior es PREFIJO de la nueva (sólo se agrega al final; ningún índice existente se mueve)", SN["bancotox"][:len(SO["bancotox"])] == SO["bancotox"])
TO, TN = [e.split(":")[0] for e in SO["toxb04"]], [e.split(":")[0] for e in SN["toxb04"]]
add = len(TN) - len(TO)
dif = next(i for i, (x, y) in enumerate(zip(TO, TN)) if x != y)
check("toxb04 (estructura por posición): sólo el último elemento existente (el título h3 «Flashcards del bloque 04») cambia de índice; los 289 anteriores quedan en su posición", dif == len(TO) - 1 and TO[-1] == "h3" and SO["toxb04"][-1].startswith("h3:") and SN["toxb04"][-1] == SO["toxb04"][-1] and TN[-1] == "h3", (dif, len(TO), add))
check("toxb04: sólo se intercalan los elementos de la pregunta nueva (1 pregunta + 4 opciones + 3 párrafos de respuesta + 1 trampa = 9)", add == 9, add)
# nada externo en lo agregado
agregado = "".join(N[k] for k in nuevos) + sec + par10
check("lo agregado no contiene URLs ni referencias externas", not re.search(r"https?://|gov\.br|butantan|bula\b|PCDT|Ministerio|Goldfrank|Ellenhorn|UpToDate|sciel", agregado, re.I))
check("balance de <div> del archivo: +0 respecto de la base (las inserciones son bloques cerrados)", new.count("<div") - new.count("</div>") == old.count("<div") - old.count("</div>"))
pk = open(PK, encoding="utf-8").read()
check("pack §11 presente con 11.1–11.5", all(f"### 11.{i}" in pk for i in range(1, 6)) and "## 11. " in pk)
s11 = pk[pk.index("## 11. "):]
check("pack §11: W1 Q3 sin inserción con comparación real; compresas pendientes de fuente permitida; delta de inventario +1 pregunta / +2 ítems / +1 MC; F08 pendiente", "no se inserta" in s11.lower() and "+1 pregunta única" in s11 and "+2 ítems" in s11 and "+1 MC" in s11 and "PENDIENTE" in s11 and "No se localizó ningún libro" in s11)
check("pack §11.4: la escala 5/10/20 se atribuye a SALon/Lonomia y NO al escorpionismo", "SALon" in s11 and "Lonomia" in s11 and "no se atribuye al escorpionismo" in s11.lower())
check("pack §11.2: no se clasifica como duplicata la composición de varias preguntas (brecha evaluativa no demostrada por enunciado incompleto)", "no se afirma duplicata" in s11 and "brecha evaluativa" in s11)
check("pack §11: ids de Drive de las fuentes leídas", all(i in s11 for i in ("1BCkkS38wDDG-Sl6V6Zzla7RyN1K2Q6IJ", "1BB5sZC_L0j-rlwmVhoCDjOi9rVoqZv67", "1oXBbTNR7rfoUYTyUCFF6XUokafhm_V-e")))
print(f"{ok}/{ok+fail} verificaciones"); sys.exit(1 if fail else 0)
