# Toxicología · PR 4 — coherencia y seguridad (30/11/2026)

Apilada: `main` ← #738 ← #739 ← #740 ← **PR 4 (esta, coherencia y seguridad)** ← PR 5 (inventario final). Agente: Claude 4. **Nada activado ni publicado; sin escrituras en Supabase.**

## 1. Qué cambia (texto; ids y claves se conservan; una opción cambia en `q-b08q03`, ver §2)
| Pieza | Antes | Ahora | Motivo |
|---|---|---|---|
| Resumen del bloque 08 («Lonomia»), rótulo de la figura (SVG) y tarjeta «Lonomia: mecanismo» (bloque + 2 copias del mazo) | «lonofibrasas y lonomiasinas» (nombres no comprobados) | *Lonomia obliqua*: **Losac** (activa el factor X) y **Lopap** (activa la protrombina); «coagulopatía de consumo parecida a la CID, con plaquetas con frecuencia preservadas» | decisión de la coordinación (30/11): retirar nombres no verificados; PubMed 16707933 y 12574817 indicados por la coordinación (no leídos íntegros aquí) |
| Resumen del bloque 08 (araña «caranguejeira», 2 pasajes) y tarjeta «Error frecuente · Bloque 08» (3 copias) | «no es peligrosa» / «sin importancia médica, sólo pelos» | «casi no tiene importancia médica (no hay suero)»; «sus pelos urticantes irritan la piel y los ojos» | no confundir ausencia de relevancia en salud pública con imposibilidad de lesión; no se generaliza a todas las caranguejeiras |

## 2. Escorpionismo: compresa y suero (resuelto con el PCDT oficial; divergencia con la cátedra registrada)
**Fuente (verificada visualmente por la coordinación, 30/11):** PCDT de Acidentes Escorpiônicos 2025 (Conitec) — https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-acidentes-escorpionicos : p. impresa **16, §7.2**: «sugere-se aplicar uma compressa morna na área afetada, visando à redução da intensidade da dor»; p. **18, Quadro 5**: **leve sin suero · moderado 3 frascos-ampolla · grave 6 (máximo 6)** (esquema brasileño). **No lo abrí yo** (`www.gov.br` no resuelve DNS en esta sesión); el texto citado es el que dio la coordinación. No se extrapola a Paraguay.
**Cátedra (lámina y resumen):** compresas con agua fresca o fría, «nunca calientes»; suero «15 gotas/min o 50 mL/h durante 1 h, misma dosis en niños y adultos, renovable 2 veces cada 5 h» (velocidad y repetición **no verificadas** en el PCDT: se conservan rotuladas «según la cátedra»).
| Pieza (todas las copias, bloque y banco) | Antes | Ahora |
|---|---|---|
| Tabla del resumen «Escorpión»: primeros auxilios | «compresas con agua fresca o fría» | analgesia + **compresa tibia** (PCDT 2025) y nota de la divergencia con la lámina |
| Tabla: casos graves | suero antiescorpiónico | + referencia oficial de Brasil (leve sin suero · moderado 3 · grave 6; máx. 6) |
| Tabla: cómo se administra | «15 gotas/min o 50 mL/h durante 1 h… renovable 2 veces cada 5 h» | **retirado de todas las copias** (resumen, explicación de la pregunta del niño, tarjeta ×3): «bajo protocolo y evaluación especializada»; la transcripción de la lámina queda solo aquí (§2b) |
| Pie de la lámina | «la compresa… acá es fría» | la lámina muestra fría; el PCDT sugiere tibia (la imagen **no se tocó**) |
| `q-b08q03` (+ banco) | «excepto: b) compresas calientes» (clave b) | **mismo id y misma clave b**: la opción b pasa a «colocación de un torniquete…» (error inequívoco); a, c, d idénticas; explicación con el PCDT y la divergencia; rótulo **«Pregunta complementaria»** (el enunciado de examen original ya no se reproduce; 8-A.4) — reformulación registrada (8-A.1-B/8-A.9) |
| Trampa de `q-b08q03` y tarjetas «Escorpión: tratamiento», «Error frecuente», «Loxosceles: conducta práctica» (×3) | «frías… nunca calientes» | escorpión: tibia (PCDT; la cátedra indica fría); loxoscelismo leve: frías, nunca hielo directo |
| Barra de frecuencia | «excepto compresas calientes» | «pregunta de examen: la compresa» |
| `q-b08q21` explicación (a) | «compresas frías: medida del escorpionismo» | tibia en escorpionismo, fría en loxoscelismo leve; calman dolor leve, no un dolor extremo |
| Caranguejeira: resumen (2), tabla de la lámina, `q-b08q02` y `q-b08q23` (explicaciones), tarjeta (×3) | «duele poco o nada», «no a su mordedura», «solo pelos», «no requiere tratamiento» | según la cátedra duele poco; puede doler y dejar lesión local; los pelos urticantes irritan piel y **ojos**; sin suero no es sin riesgo; casos leves: tratamiento sintomático. No se generaliza a todas las caranguejeiras |

**Efecto en contagens:** 355 preguntas sin cambios; «Basada» 95 / «complementaria» 260 (`q-b08q03` pasa de «Basada» a «complementaria»).

## 3. Verificación
`python3 -I tools/qa/toxicologia-coerencia/estatico.test.py` (base PR 4): solo cambian los pasajes de §1; ids/claves/alternativas idénticos; ya no queda «lonofibrasas»/«lonomiasinas»; se mantiene «compresas frías… nunca calientes» (pendiente §2).

## 2b. Transcripción interna de la cátedra (NO se muestra al alumno; no confirmada)
Lámina/resumen de la cátedra (Clase de escorpionismo): «perfusión IV, misma dosis en niños y adultos: 15 gotas/min o 50 mL/h durante 1 hora; puede renovarse 2 veces cada 5 horas según evolución». **No está confirmada en la fuente oficial** (PCDT 2025; Guía de Vigilancia del Ministerio de Salud: https://miniapps.saude.gov.br/animais-peconhentos/guia-de-vigilancia/informacoes-do-guia-de-vigilancia/guia-de-acidentes-escorpionicos — **moderados y graves: 3 y 6 frascos-ampolla**) y podría entrar en conflicto con la dosis máxima; se retiró del sitio. En castellano se usa «compresa tibia» (morna es portugués).
