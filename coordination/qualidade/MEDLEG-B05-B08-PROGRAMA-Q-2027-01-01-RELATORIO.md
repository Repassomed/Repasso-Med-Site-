# Medicina Legal · Programa Q · B05–B08 (medlegb05 a medlegb08) · 01/01/2027

Tarefa: issue #1684, lote B05–B08. Só `medicina-legal.html` (blocos) e este relatório. `bancomedleg`, flashcards e introduções **não foram tocados**. Nada apagado, nenhuma questão reescrita, ids/gabaritos/letras/explicações iguais. Base: `main` atual (`48e1497`). Nota: as questões do arquivo não têm `id=`; cada uma é identificada abaixo por **posição no bloco** + início do enunciado.

## Contagens (bloco; o banco não muda)

| Bloco | Questões | Prova (tag) | Complementares | Recolhidas (antes → depois visíveis) |
|---|---|---|---|---|
| medlegb05 (Bloque 11) | 13 | 10 | 3 | 1 → visíveis 2 |
| medlegb06 (Bloque 12) | 18 | 15 | 3 | 2 → visíveis 1 |
| medlegb07 (Bloque 05) | 25 | 9* | 16 | 3 → visíveis 13 |
| medlegb08 (Bloque 06) | 15 | 10* | 5 | 1 → visíveis 4 |
| **Total** | **71** | | | **7 recolhidas** |

\* Contagem pelas tags `quiz-tag oficial` (inclui as V/F «basada en examen»). O pedido falava de 10 (b07) e 11 (b08): a diferença são as duas «Pregunta complementaria basada en material de la cátedra» (b07 q24, b08 q12), que ficam como complementares.

## Decisão por questão complementar

Critério: a explicação da questão de prova conta (#1771); se algum distrator pega quem só sabe a prova, fica visível (#1743); só recolhi quando nenhum distrator nem detalhe exclusivo da alternativa correta acrescenta avaliação.

### medlegb05
- **q7** exhumación — mantida (nenhuma prova cobre exhumação).
- **q8** levantamiento: dado que se perde ao trasladar — **RECOLHIDA**. Prova q3 (levantamiento = primeiro tempo; posição e fenômenos in situ «antes de que nada se mueva»); distratores (peso dos órgãos, toxicologia, sinais particulares) não pegam quem sabe a q3.
- **q9** correlação trajetos internos/externos — mantida (nenhuma prova cobre; distrator «culpabilidade» testa algo além).
- q10, q11 (V/F) e as de prova: intactas.

### medlegb06
- **q5** parte II do certificado — **RECOLHIDA**. Prova q1 (explicação e «Para no confundir») e q14 (alt. d) ensinam que o estado contribuinte vai na parte II.
- **q8** recetas em branco — mantida (as provas não cobrem; distratores b e c testam algo a mais).
- **q9** titularidade da historia clínica — **RECOLHIDA**. A explicação da prova q3 (alt. d) já diz que os dados são do paciente e o suporte é custodiado pela instituição; os três distratores caem com isso. O «direito de acesso» só está na alternativa correta (#1735).
- q10 (V/F) e as de prova: intactas.

### medlegb07
- **q7** cores diferentes → datas diferentes — **RECOLHIDA**. Prova q3 (cor depende do tempo), q11 (distinguir lesões de datas distintas) e q2 (lesão post mortem não tem circulação).
- **q8** precipitação (lesão interna com pouco dano externo) — mantida (sem equivalente).
- **q9** frotamiento → escoriações — **RECOLHIDA**. Prova q4: a escoriação é perda de epiderme por roce/fricção; distratores (hematomas profundos, incisas, fraturas por compressão) não pegam.
- **q12** conceito jurídico de lesão — mantida.
- **q13** art. 112 — mantida (distrator c, art. 111, e os três supostos não estão nas provas; a q5 só cobre «perigo de vida real»).
- **q14** contusão complexa — mantida.
- **q15** erosão × escoriação — mantida (exige o conceito de erosão e a fronteira do corpo papilar, além da q4).
- **q16** hematoma × equimose — mantida (mecanismo de infiltrar × coleccionar só está nesta).
- **q17** equimose subconjuntival; **q18**, **q19** mordedura; **q20** precipitação × queda; **q21** atrición; **q22** (V/F) arrancamento sem hemorragia — mantidas (a q25 de prova só pede reconhecer o arrancamento).
- **q23** (V/F) incisão exploradora: sangue que se lava = equimose? — **RECOLHIDA**. Prova q2 (alt. d e explicação: sangue que se lava não é infiltração) e q4 «Para no confundir» (lividez × equimose).
- **q24** caso «basada en material de la cátedra» — mantida (exige tabela cronológica e art. 111/112).

### medlegb08
- **q7** lesões de tentativa — **RECOLHIDA**. A explicação da prova q15 define as heridas de vacilación como «lesiones de tentativa»: cortes superficiais e paralelos, zona acessível à própria mão, orientam a autolesão; as de defesa também estão explicadas.
- **q8** profundidade × comprimento da lâmina — mantida (nenhuma prova ensina que a profundidade pode superar a lâmina).
- **q9** escopeta/distância — mantida.
- **q12** caso cátedra (antebraço, art. 112) — mantida.
- **q13** «halo de Fisch» e «taraceo» — mantida: termos só nomeados; as provas usam «anillo erosivo» e «tatuaje» sem a sinonímia.

## Como ficou no arquivo
Cada bloco tem um `<details class="video-collapsible rm-mas-complementarias">` (summary «➕ Más preguntas complementarias · N preguntas de repaso», N=1 ou 3…) colocado depois da última questão e antes do `</div>` que fecha o quiz, com o mesmo wrapper da Toxicología/Fisiopatología II. Os itens movidos têm texto **idêntico** ao original.

## Conferências (por script)
- Os 7 itens movidos aparecem uma vez no bloco (dentro do `<details>`) e uma vez no banco, ambos com o texto original.
- Removendo os itens movidos e os 4 `<details>`, o arquivo antes e depois é idêntico byte a byte.
- Lista de `id=` idêntica; 490 `quiz-item` e 140 `checkTF` antes e depois; `<div>` e `<details>` abertos = fechados (+4/+4).
- `toggleAnswer`/`checkTF` são `onclick` inline por item, sem depender de posição; não testei em navegador.

## Pendências
1. As introduções de B05–B08 não foram alteradas (ordem do pedido); se citarem contagem, vale conferir depois do recolhimento.
2. **Inconsistência a decidir:** b07 prova q4 define excoriação como «únicamente epidermis» enquanto a complementar q15 diz que a excoriação atinge a derme e a erosão só a epiderme. Não toquei em nenhuma (regra: não mexer em prova).
3. b06 prova q16 traz a nota de divergência do art. 255/254 e q18 a de terminologia «informe»; mantidas como estão.
4. Bancos `-bk`/`bancomedleg` não recolhem; não mudaram. Flashcards não tocados.
5. Não vi o site renderizado; olhar o recolhimento na prévia.
