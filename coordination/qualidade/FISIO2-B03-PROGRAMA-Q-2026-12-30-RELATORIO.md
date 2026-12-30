# Fisiopatología II · Bloque 03 (Hígado, `fp2b03`) · Programa Q · 30/12/2026

Só `fisiopatologia-ii.html` e este relatório. Ids `b03q01…b03q30`, cópias `b03qNN-bk` no `bancofp2` (não mudam: o banco não recolhe). O bloco aparece como «bloque 05» nos flashcards (numeração por ordem no arquivo).

Questões de prova: **q01** (VHA não cronifica), **q28** (HBsAg primeiro marcador), **q29** (ascitis: hipertensão portal + vasodilatación esplácnica + RAAS), **q30** (completar: cirrosis).

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões (bloco / banco) | 30 / 30 | 30 / 30 |
| Basada en preguntas de examen | 4 | 4, intactas |
| Complementares visíveis | 26 | 25 |
| Em «➕ Más preguntas complementarias» | 0 | 1 |

## Decisão por id
**Recolhida (mesmo id, texto idêntico):** **b03q14** (três características morfológicas da cirrosis). A q30 exige o mesmo: cirrosis = fibrose difusa + nódulos regenerativos. Nenhum distrator pega quem sabe só isso: a (infiltrado/hepatitis de interfase) e b (esteatosis/colestasis/necrosis) não têm fibrose nem nódulos, e d (fibrosis *localizada*, hiperplasia focal) cai com a palavra «difusa». «Tabiques en puentes» e «arquitectura alterada» só estão na alternativa correta (#1735).

**Mantidas visíveis (todas as demais complementares), com o motivo:**
- q02, q03, q06, q22, q23: serologia da hepatite B além do HBsAg inicial da q28 (ventana, vacunado × curado, sobreinfección VHD, cronificação por idade, HBcAg). Distratores testam algo a mais.
- q04, q08, q09–q13, q15, q16, q18: patogenia, histologia, alcohol/NAFLD, classificação micro/macronodular, gradiente portal e laboratório: sem equivalente na prova.
- q05, q24, q25: hepatite C. A q01 só toca a cronificação da VHC; q05 e q24 pedem família, genótipos e ausência de imunidade; q25, cronologia de PCR × anticorpos.
- q07, q19, q20, q21: VHE e VHA além de «não cronifica». Os distratores de q19 (transfusión, edad) pegariam quem sabe só a q01.
- q17: sinais de hipertensão portal; a q29 cobre o mecanismo da ascitis, não os sinais.
- q26, q27: descompensação e cociente AST/ALT, sem equivalente.

**Reformulações: nenhuma.** Quase todas já são caso ou conceituais; um contexto novo seria decorativo ou repetiria palavras da resposta correta. V/F (q07, q13, q21) em caso inverteriam a polaridade. q21 mantém a nota de literatura.

## Introdução
Acrescentada a frase: «Una de las complementarias, que repasa un punto ya cubierto, está recogida al final del bloque, en «Más preguntas complementarias».» (29+1 = 30: 4 + 26 confere).

## Conferido por script
- Lista de `id=` idêntica; nº de `quiz-item` igual; `<div>` +1 e `</div>` +1 (o wrapper do `<details>`), abertos = fechados; `<details>` +1 = `</details>` +1.
- O item movido é idêntico ao original; alternativas, letras, explicações e gabaritos: 0 mudanças. Flashcards e `-bk`: não tocados.
- O `<details>` segue a estrutura dos B01/B02. O clique nas alternativas (`normalizeOne` em `assets/app-core.js`) trata cada `.quiz-item` isoladamente. Não testei em navegador.

## Pendências
1. Flashcards não tocados (sem Supabase neste runner): conferir `user_highlights` de `fp2b03` antes de podar.
2. Não vi o site renderizado.
3. Decisão do gerente: q19 (hepatite A) está no limite; mantida visível porque os distratores c e d testam transmissão e idade.
