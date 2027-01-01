# AP II Práctica · Programa Q · relatório (2027-01-01)

Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica-ii-practica.html`
Base: `main` atual (44cc49d). **O HTML não foi alterado.** Só este relatório entra na branch.

## 1. Conferência dos números (duas etiquetas)

Etiquetas: «Basada en preguntas de examen» (inclui «Verdadero o falso · basada en examen») e «Pregunta complementaria».

| Bloco | Questões | Prova | Complementares | Decisão |
|---|---|---|---|---|
| ap2pb01–07 | 18 / 16 x6 | 0 | todas | fora do programa (sem prova) |
| ap2pb08, 10–18 | 12 | 12 (10 + 2 V/F) | 0 | nada a recolher |
| ap2pb19, 20 | 8 | 8 | 0 | nada a recolher |
| ap2pb22 | 9 | 9 | 0 | nada a recolher |
| **ap2pb09** | **18** | **12 (10 + 2 V/F)** | **6** | **analisado abaixo** |

Confirma o levantamento do gerente. (Uma contagem simples de «Basada en preguntas de examen» dá 10 porque os 2 V/F usam «basada en examen» minúsculo.) O `ap2pb24` é o banco geral e não foi tocado; não há ap2pb21 nem ap2pb23 no arquivo.

## 2. ap2pb09 · Carcinoma hepatocelular

Questões de prova (12): duas de identificação de lâmina (diagnóstico na lâmina `lam-6d-p2-chc-02`; achado macroscópico em fígado cirrótico), caso com AFP 850 e wash-in/wash-out, espessura trabecular, invasão venosa, bilis como diferenciação hepatocitária, tumor primário mais frequente, fatores de risco (intruso: vitamina C), luzes pseudoglandulares, bilis como produto, V/F sobre fundo de cirrose e V/F sobre láminas de 1–2 células. Tudo gira em torno do **carcinoma hepatocelular**.

Explicações de prova também conferidas (lição #1771): nenhuma ensina adenoma, hiperplasias nodulares, subtipos, localização do colangiocarcinoma ou o limite da AFP.

| id (ordem no bloco) | Tema | Decisão | Motivo |
|---|---|---|---|
| Complementar 1 (adenoma, anabolizantes, 12 cm, rotura) | diagnóstico de massa sem tríadas + complicação | **mantida visível** | Nenhuma prova cobre adenoma nem hemorragia intraabdominal. Exige distinguir de HNF, hemangioma e colangiocarcinoma. |
| Complementar 2 (subtipo de adenoma com alto risco) | β-catenina | **mantida visível** | Sem equivalente na prova. |
| Complementar 3 (cicatriz estrelada central) | HNF × adenoma × hemangioma × CHC fibrolamelar | **mantida visível** | Sem equivalente. O distrator d (CHC fibrolamelar) só cai sabendo a cicatriz e a benignidade, além do que a prova ensina. |
| Complementar 4 (VIH, nódulos sem fibrose) | hiperplasia nodular regenerativa | **mantida visível** | Sem equivalente; diferencia de cirrose e HNF. |
| Complementar 5 (localização do colangiocarcinoma) | 50–60 % perihiliar | **mantida visível** | A prova só cita o colangiocarcinoma como distrator (diferenciação por bilis). Localização e percentuais são ponto próprio. |
| Complementar 6 (V/F, AFP em todos os CHC) | AFP até 50 % dos avançados | **mantida visível** | A prova só dá AFP alta no caso. Saber que o valor normal não descarta o tumor é ponto a mais; o distrator «verdadeiro» pega quem só conhece o caso. |

**Recolhidas: 0. Reformuladas: 0. Mantidas visíveis: 6/6.**

Regra de lâmina: nenhuma das 6 complementares pede reconhecer imagem (são casos textuais sobre outras lesões), então a regra não obriga nem autoriza recolhimento aqui. As duas questões de lâmina (`lam-6d-p2-chc-02` e `p2-chc-macro-nodulos`) são de prova e seguem intactas.

## 3. Contagens

| | Antes | Depois |
|---|---|---|
| Questões do bloco | 18 | 18 |
| Prova | 12 | 12 |
| Complementares visíveis | 6 | 6 |
| Em «➕ Más preguntas complementarias» | 0 | 0 |

Não há `rm-mas-complementarias` no arquivo (contagem 0), e como nada é recolhido não foi criado nenhum `<details>`.

## 4. Observações para o gerente

1. Todo o ap2pb09 é coerente com o padrão Q: o bloco de prova é só CHC e o «refuerzo» cobre o restante da Clase 7 (adenoma, hiperplasias, colangiocarcinoma).
2. O banco `ap2pbanco` tem cópias dessas 6 complementares (2 ocorrências de cada enunciado). Não foi tocado, e como nada muda no bloco, bloco = banco segue igual.
3. Flashcards, introduções, grifos, ids e traços: 0 mudanças. Sem acesso a Supabase neste runner, então `user_highlights` não foi consultado (não era necessário, sem edição).
4. Decisão do gerente: se quiser recolher a complementar 6 (AFP) por parecer próxima do caso de prova com AFP 850, é possível, mas ela testa um detalhe a mais (lição #1743), então não recolhi.
5. Não vi o site renderizado.
