# Toxicología · PR 1 · dosis del suero antilonómico (SALon) y pronóstico · 30/11/2026

Alcance: **sólo** la corrección terapéutica del bloque 08 sobre `main`. Las preguntas nuevas de las fotos y del PDF P2 van en las PR 2 y 3 (apiladas sobre ésta). Nada activado, publicado ni mezclado; sin escrituras en Supabase.

## 1. Fuente primaria y estado de verificación
| Fuente | Dato | Estado |
|---|---|---|
| Ministerio de Salud de Brasil, «Acidentes por lagartas» (gov.br) y bula profesional del Butantan 2024, **p. 4, sección 8** | leve **sin antiveneno** · moderado **5 ampollas** · grave **10 ampollas** (IV) | **confirmado por la coordinación** (comentario de la #735 del 29/11/2026 y de la #738 del 30/11/2026, que verificó la tabla en la página `https://www.gov.br/saude/pt-br/assuntos/saude-de-a-z/a/animais-peconhentos/acidentes-por-lagartas/acidentes-por-lagartas/` y en la p. 4, sección 8 de la bula profesional del Butantan 2024); en esta sesión las páginas **no se abrieron literalmente** (proxy 403/DNS). Criterio de gravedad añadido al texto del sitio: por **coagulación y sangrado** (moderado = coagulación alterada con sangrado ausente o sólo en piel/mucosas; grave = coagulación alterada y sangrado en vísceras) |
| Clase 8 «Otros tipos de accidentes» del profesor (`Clase 8 Otros tipos de accidentes.pptx`, Drive id `1oXBbTNR7rfoUYTyUCFF6XUokafhm_V-e`, 31,8 MB) | tabla «Leve (sólo sangrado cutáneo) 5 · Moderada (sangrados mucosos o digestivos leves) 10 · Grave (hemorragia interna, TP no coagulable) 20 ampollas, IV lenta, diluida en 100 mL SF» y la frase «con suero dentro de las primeras 24 h la recuperación es rápida y completa; sin tratamiento, mortalidad 15–20 %» | texto extraído por Drive (verbatim); **número impreso de slide: 44**; **la lámina no se pudo renderizar** (el PPTX supera el límite de 10 MB del conector): **verificación visual pendiente** |
| `07 FINAL - Toxicología…pdf` (Drive id `1DAKsjCkgVVr9W4j7kcM-ZLwc7zzIMQZt`, págs. 24–25) | lonomiasis **sin tabla de dosis** y sin mortalidad («SALon – dentro de las primeras 24 h») | leído (ordinales verificados) |

**Decisión.** La escala 5/10/20 **no se presenta como conducta clínica** en ningún lugar de la matéria. Como el slide 44 no se verificó visualmente, **no se enseña la escala como contenido de la cátedra**: sólo se **avisa** que el slide de la Clase 8 presenta una escala distinta y que está pendiente de verificación. La frase «recuperación completa / mortalidad 15–20 %» se retiró (sin fuente oficial para ese contexto).

## 2. Qué cambió (bloque y banco, todas las copias)
| Pieza | Antes | Ahora |
|---|---|---|
| Resumen «Paso 02 · Suero SALon» | «Leve 5 · moderada 10 · grave 20 ampollas, IV lenta en 100 mL de SF» | referencia oficial (leve sin antiveneno · moderado 5 · grave 10, IV) + aviso de que el slide de la Clase 8 difiere (pendiente) |
| Tarjeta «Lonomia: suero SALon» ×3 (bloque + 2 del mazo) | ídem | ídem |
| `q-b08q14` (+ banco) | «¿cuál es la dosis… grave?», clave **b = 20**, explicación «escala de la cátedra» | «**Según el Ministerio de Salud de Brasil y la bula del Butantan**, ¿cuántas ampollas… grave?», clave **c = 10** (alternativas, rótulo e id intactos); la explicación da la referencia oficial y avisa de la divergencia del slide. **Cambio de clave registrado** (el Guard lo marca como `gabarito-alterado`: decisión humana expresa) |
| Pronóstico: resumen (`rmc-cap`), tarjeta ×3, trampa de `q-b08q14` ×2 | «recuperación completa en 24 h; mortalidad 15–20 %» | «más eficaz cuanto antes se administra el suero (bula del Butantan); sin suero oportuno puede evolucionar a hemorragia grave; la insuficiencia renal aguda es una complicación crítica (Ministerio de Salud)» |
| Lámina del bloque 08 (pie y *alt*) | decían que traía «la tabla de dosis» | la imagen **no tiene** tabla de dosis (abierta y leída): pie y *alt* corregidos; imagen intacta |

## 3. Preservación y contagens
Los 702 ítems de pregunta, los 1416 flashcards y todos los ids siguen presentes; **sólo** cambian `q-b08q14` y su espejo. Contagens declaradas sin cambio (351 en el cuerpo, 351 en el banco; 316 + 35). Marcaciones de alumnos (Supabase, sólo lectura, 28/11): `toxicologia` = 0 grifos / 0 notas / 0 trazos.

## 4. Pendientes que NO se resuelven aquí
Verificación visual del slide 44 (José: dividir el PPTX o enviar la lámina) · si la cátedra desea que la escala del slide se enseñe como «escala de la cátedra» (sólo con la lámina comprobada y con aviso de seguridad) · divergencia de la lámina del bloque 08 («consume factores y plaquetas» frente a «plaquetas normales o apenas disminuidas»).
