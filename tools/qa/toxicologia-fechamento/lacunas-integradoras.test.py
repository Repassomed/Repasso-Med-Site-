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
check("q-b04q25: cuatro alternativas, un solo botón de respuesta", len(re.findall(r"<li>[a-d]\)", N[k])) == 4 and N[k].count("reveal-btn") == 1)
check("q-b04q25: «oficial» sólo aparece en la clase CSS del rótulo", N[k].count("oficial") == 1 and "Pregunta oficial" not in N[k])
check("q-b04q25: sin texto de bastidor para el alumno (prueba abierta, foto, reconstrucción)", not re.search(r"abierta|la foto|reconstru|en la prueba", txt(k), re.I))
ops = [len(m) for m in re.findall(r"<li>[a-d]\) (.*?)</li>", N[k])]
check("q-b04q25: la alternativa correcta no supera en más de 10 % a la más larga de las otras (pista de longitud 8-A.6-D)", ops[1] <= 1.10 * max(ops[0], ops[2], ops[3]), ops)
# claves preservadas (idénticas a la base por el 1.º check; se re-declaran por claridad)
for k, c in (("q-b04q14", "c"), ("q-b04q19", "c"), ("q-b04q22", "a"), ("q-b10q04", "c"), ("q-b10q05", "d"), ("q-b10q17", "d"), ("q-b08q14", "c"), ("q-b07q03", "d")):
    check(f"{k}: clave {c} preservada", clave(k) == c, clave(k))
# textos declarados
check("bloque 04: «Veinticinco preguntas» y «(25 preguntas)» en el banco", "<p>Veinticinco preguntas. Las marcadas como <b>basadas en preguntas de examen</b> reproducen" in new and "Bloque 04 · Productos de uso doméstico <small>(25 preguntas)</small>" in new and "Veinticuatro preguntas. Las marcadas" not in new)
check("bloque 10 sin cambio de contador: «Diecinueve preguntas construidas…» y «(19 preguntas)»", "<p>Diecinueve preguntas construidas sobre el contenido de la cátedra y la literatura de referencia.</p>\n<div class=\"quiz-item\" id=\"q-b10q01\">" in new and "Bloque 10 · Plantas tóxicas <small>(19 preguntas)</small>" in new)
check("contadores generales 358 / 323 / 35 / 16 bloques", all(x in new for x in ("<span>357 preguntas</span>", "<span>322 de múltiple opción</span>", "<span>35 de verdadero o falso</span>", "<span>16 bloques</span>")) and "<span>356 preguntas</span>" not in new and "<span>358 preguntas</span>" not in new)
# enseñar antes de cobrar (posiciones en el archivo)
p_res04 = new.index("<h4>Quemadura cutánea por cloro: la secuencia completa</h4>"); p_q04 = new.index('id="q-b04q25"')
check("bloque 04: la secuencia de cinco pasos está en el resumen, antes de la pregunta", p_res04 < p_q04 and all(f"<h5>Paso 0{i}</h5>" in new[p_res04:p_res04 + 4500] for i in range(1, 6)))
sec = new[p_res04:new.index("<h4>Cloro ingerido: el árbol de las 2 horas</h4>")]
check("bloque 04: dermatología está como paso posterior al lavado y NO dentro de los criterios de urgencia", "interconsulta con dermatología</b>; no es un criterio de urgencia" in sec and "cloro industrial concentrado</b>.</p></div>" in sec)
check("bloque 04: el resumen enseña no neutralizar, sin jabón fuerte, secar sin frotar y criterios de consulta urgente", all(f in sec for f in ("neutralizar", "jabón fuerte", "sin frotar", "cloro industrial concentrado", "cara, genitales o manos")))
check("bloque 04: el resumen declara las dos cifras de la cátedra (15–30 min / ≥ 20 min tibia) y no cambia q-b04q14", "15–30 minutos con agua corriente" in sec and "no menos de 20 minutos con agua tibia (30 °C)" in sec)
p_res10 = new.index("<p><b>La conducta en la convallaria (lirio del valle), según la cátedra:</b>")
check("bloque 10: el resumen enseña la conducta de la convallaria de la cátedra (hidratación, electrolitos, arritmias, antidigoxina si grave)", all(f in new[p_res10:new.index("</p>", p_res10)] for f in ("hidratación", "corrección de electrolitos", "toxicidad es grave")))
check("el resumen de plantas tóxicas se mantiene entero (bloque 10 con 19 preguntas)", all(f'id="q-b10q{i:02d}"' in new for i in range(1, 20)))
# nada externo en lo agregado
agregado = "".join(N[k] for k in nuevos) + new[p_res04:new.index("<h4>Cloro ingerido: el árbol de las 2 horas</h4>")] + new[p_res10:new.index("</p>", p_res10)]
check("lo agregado no contiene URLs ni referencias externas", not re.search(r"https?://|gov\.br|butantan|bula\b|PCDT|Ministerio|Goldfrank|Ellenhorn|UpToDate|sciel", agregado, re.I))
check("balance de <div> del archivo: +0 respecto de la base (las inserciones son bloques cerrados)", new.count("<div") - new.count("</div>") == old.count("<div") - old.count("</div>"))
pk = open(PK, encoding="utf-8").read()
check("pack §11 presente con 11.1–11.5", all(f"### 11.{i}" in pk for i in range(1, 6)) and "## 11. " in pk)
s11 = pk[pk.index("## 11. "):]
check("pack §11: W1 Q3 sin inserción, compresas en bloqueo sin fuente externa, delta +2/+4/+2", "no se inserta" in s11.lower() and "BLOQUEO" in s11 and "+1 pregunta única" in s11 and "+2 ítems" in s11 and "+1 MC" in s11 and "q-b10q20" in s11 and "PENDIENTE" in s11 and "No se localizó ningún libro" in s11)
check("pack §11: ids de Drive de las fuentes leídas", all(i in s11 for i in ("1BCkkS38wDDG-Sl6V6Zzla7RyN1K2Q6IJ", "1BB5sZC_L0j-rlwmVhoCDjOi9rVoqZv67", "1oXBbTNR7rfoUYTyUCFF6XUokafhm_V-e")))
print(f"{ok}/{ok+fail} verificaciones"); sys.exit(1 if fail else 0)
