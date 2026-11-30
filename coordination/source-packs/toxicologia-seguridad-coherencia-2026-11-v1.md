# Toxicología · PR 5 — coherencia y seguridad (30/11/2026)

Apilada: `main` ← #738 ← #739 ← #740 ← PR 4 (inventario) ← **PR 5 (esta)**. Agente: Claude 4. **Nada activado ni publicado; sin escrituras en Supabase.**

## 1. Qué cambia (solo texto; sin ids, claves, alternativas ni contagens)
| Pieza | Antes | Ahora | Motivo |
|---|---|---|---|
| Resumen del bloque 08 («Lonomia»), rótulo de la figura (SVG) y tarjeta «Lonomia: mecanismo» (bloque + 2 copias del mazo) | «lonofibrasas y lonomiasinas» (nombres no comprobados) | *Lonomia obliqua*: **Losac** (activa el factor X) y **Lopap** (activa la protrombina); «coagulopatía de consumo parecida a la CID, con plaquetas con frecuencia preservadas» | decisión de la coordinación (30/11): retirar nombres no verificados; PubMed 16707933 y 12574817 indicados por la coordinación (no leídos íntegros aquí) |
| Resumen del bloque 08 (araña «caranguejeira», 2 pasajes) y tarjeta «Error frecuente · Bloque 08» (3 copias) | «no es peligrosa» / «sin importancia médica, sólo pelos» | «casi no tiene importancia médica (no hay suero)»; «sus pelos urticantes irritan la piel y los ojos» | no confundir ausencia de relevancia en salud pública con imposibilidad de lesión; no se generaliza a todas las caranguejeiras |

## 2. Pendiente verificado como NO resuelto (no se tocó)
- **Compresas en el escorpionismo.** Resumen, 4 tarjetas (×3 copias), explicaciones y la pregunta «excepto compresas calientes» del bloque 08 enseñan **compresas frías, «nunca calientes»** (cátedra). La coordinación informa que el **PCDT oficial 2025** (gov.br/…/pcdt/a/acidentes-escorpionicos) recomienda **compresa tibia para el dolor**. En esta sesión **no se pudo abrir** esa página (DNS/proxy: `www.gov.br` no resuelve), por lo que **no se verificó el texto** y **no se cambió** ni el contenido ni la clave de la pregunta (cambiar la clave de una pregunta «Basada en examen» requiere decisión expresa de José). **Para decidir:** (a) texto exacto del PCDT; (b) material del profesor; (c) si la pregunta se reformula (id y clave se preservan solo si el nuevo enunciado sigue defendible) o se mantiene con aviso.
- **Dosis del suero antiescorpiónico** (según el PCDT vigente, sin extrapolar Brasil a Paraguay): no verificada, por el mismo motivo.
- Revisión de «caranguejeira» en preguntas: las preguntas existentes solo evalúan «poco o ningún dolor» y quedan coherentes con el nuevo texto.

## 3. Verificación
`python3 -I tools/qa/toxicologia-coerencia/estatico.test.py` (base PR 4): solo cambian los pasajes de §1; ids/claves/alternativas idénticos; ya no queda «lonofibrasas»/«lonomiasinas»; se mantiene «compresas frías… nunca calientes» (pendiente §2).
