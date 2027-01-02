# Semiología II · Programa Q · Lote 1 (s2-b02 a s2-b05) · 02/01/2027

Arquivo único alterado: `semiologia-ii.html`. Base: `main` em `ee02860` (`git fetch origin main`; a branch coincide com ela).
**s2-b01 não foi tocado** (24 traços de alunos). `s2-banco`, `s2-flashcards`, introduções, gabaritos, textos, ordem visível e grifos: 0 mudanças.

## Método
- Questões de prova contadas por «Basada en preguntas de examen». A etiqueta «… · basada en examen» não existe neste arquivo (0 ocorrências).
- As questões recolhidas foram movidas sem edição para `<details class="video-collapsible rm-mas-complementarias">` no fim do quiz do próprio bloco, dentro de `s2-quiz-card`, antes dos flashcards. Estas questões não têm `id=`; o clique usa `normalizeOne` por `.quiz-item` (não depende de posição). Não testei em navegador.
- Regra: recolhe só se uma questão de prova do mesmo bloco, contando alternativas e explicação, exige o mesmo conhecimento e nenhum distrator pega quem sabe só a prova.

## Contagens
| Bloco | Questões | Prova | Complementares antes | Recolhidas | Visíveis depois |
|---|---|---|---|---|---|
| s2-b02 | 11 | 3 | 8 | 3 | 5 |
| s2-b03 | 39 | 19 | 20 | 6 | 14 |
| s2-b04 | 17 | 8 | 9 | 4 | 5 |
| s2-b05 | 17 | 8 | 9 | 2 | 7 |
| **Total** | 84 | 38 | 46 | 15 | 31 |

## Decisões
### s2-b02 (prova: diagnóstico clínico/Rx; cuadro clínico; aguda × crónica)
- Etiopatogenia (CITE): visível, pede a lista de vírus e bactérias além de «casi siempre viral».
- **Causa más frecuente (MCQ): recolhida.** A prova aguda × crónica ensina «casi siempre viral», e o distrator bacteriano é o erro da alternativa b da prova.
- **Defina bronquitis crónica: recolhida.** Mesma definição (3 meses/ano, 2 anos) exigida na prova aguda × crónica.
- Caso (30 anos, esputo amarillo): visível, o distrator «antibiótico por el esputo» não é coberto.
- Ruta de decisión: visível, a ruta inteira não está na prova.
- **IPPA, único paso alterado: recolhida.** A prova aguda × crónica ensina «solo altera la auscultación».
- Lactante/VSR e V/F hiperreactividad 6–8 semanas: visíveis, sem equivalente.

### s2-b03 (19 de prova)
Recolhidas:
- **V/F asma episódica e variable:** a prova do paciente com sintomas variáveis e períodos assintomáticos exige a mesma ideia.
- **VEF₁ 45 % → moderado:** mesma tabela da prova «VEF₁ 52 %».
- **Peak flow como alternativa à espirometría:** a prova V/F do peak flow ensina fluxo, variabilidade e alternativa.
- **Asma × EPOC, reversível × persistente:** a prova VEF₁/CVF < 0,70 e a do caso com broncodilatador ensinam isso.
- **COMPLETE pletismografia:** mesma questão que a prova do volume residual.
- **COMPLETE asma no controlada:** aplica a regra dos 4 parâmetros da prova «parámetros de control del asma».

Visíveis, com motivo:
- Defina asma, factor de riesgo (atopia), factores de riesgo (CITE), desencadenantes do asma, examen físico del asma, sibilancias en espiración, toda sibilancia, fenotipo: sem equivalente de prova.
- Broncoprovocación: a prova só nomeia o teste; o distrator prick test também é nomeado lá, então pega quem sabe só a prova.
- Espirometría restrictiva, hipocratismo, caso EPOC integrador, GOLD moderada (cortes GOLD só em nota da prova, não são o ponto avaliado): além da prova.
- V/F espirometría normal no intercrítico: exige a implicação clínica, além da variabilidade.

### s2-b04 (8 de prova)
Recolhidas:
- **Caso UTI, hallazgo más sugestivo de consolidación:** a prova de VV aumentadas + matidez elimina a, b, c.
- **VV típicamente aumentadas:** mesmo conhecimento da prova do exame físico da pneumonia.
- **V/F 72 h = nosocomial:** mesma regra das 48 h da prova intrahospitalaria.
- **COMPLETE CRB-65:** mesma escolha que a prova da escala sem urea.

Visíveis: NAC × nosocomial (EXPLIQUE, traz germes hospitalares resistentes a mais), sinais radiológicos da condensación (broncograma, silueta: a prova cobre só a silueta), absceso (reconhecer a imagem que a prova não nomeia), broncograma aéreo, procalcitonina.

### s2-b05 (8 de prova)
Recolhidas:
- **Percusión del neumotórax:** idêntica à prova do exame físico do neumotórax.
- **V/F VV aumentadas no derrame:** a tétrada do caso de derrame e o exame do neumotórax ensinam VV disminuidas.

Visíveis: enfermedades exudativas, signos radiológicos e exame físico do derrame (soplo pleurítico, egofonía a mais), trasudado por ICC, critérios de Light, neumotórax espontáneo primario (a prova cobre o secundário), caso integrador de neumotórax secundario.

## Conferido por script
- Cada `<section>` s2-b01…s2-b10, `s2-tablas`, `s2-banco` e `s2-flashcards` comparada com a `main`: fora de b02–b05 o texto é idêntico.
- Em b02–b05 o multiconjunto de questões é idêntico ao da `main` (11, 39, 17, 17), e a ordem das visíveis não mudou.
- Cada wrapper está no próprio bloco, antes dos flashcards (3, 6, 4, 2 questões).
- `<div>` e `<details>` balanceados em todos os blocos; «Basada en preguntas de examen» igual por bloco (3, 19, 8, 8).

## Pendências
1. Não vi o site renderizado; olhar o recolhimento de b02–b05 na prévia.
2. Decisão sua: GOLD moderada (b03) e caso de neumotórax secundario (b05) estão no limite e ficaram visíveis.
3. Sem Supabase neste runner: traços/grifos de b02–b05 não conferidos (a Regra pede só mover questões, sem cortar texto).
4. Os itens do banco geral não foram tocados.
