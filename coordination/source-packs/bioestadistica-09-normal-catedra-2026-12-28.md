# Bioestadística · Bloque 09 — fonte da cátedra (pacote para o runner)

Fonte: slide da cátedra `09 - Distribución normal.pdf` (Drive `1umDpoBsUGswYi-RvA8rfUuU3DdDYcTpK`, pasta «Bioestatistica»), Prof. Aldo René Arévalos Ysasi, título «UNIDAD VI · Medidas de distribuciones continuas y discretas». Extraído por Claude 5 (gerente) em 28/12/2026. As fórmulas saíram ilegíveis na extração e foram reescritas na forma padrão. **Contas recalculadas pelo gerente: o slide tem 1 erro numérico e 2 frases imprecisas (seção 6).**

## 1. Ideia central
- A normal é a distribuição de probabilidade mais importante: muitas populações têm distribuição normal ou se ajustam bem a ela. O nome vem da frequência («normalidad») com que os fenômenos se parecem com ela. Curva simétrica, em forma de sino: **campana de Gauss**.
- Variáveis que costumam seguir a normal (lista da cátedra):
  - caracteres morfológicos (talla, peso, envergadura, diámetro, perímetro);
  - caracteres fisiológicos (efeito de uma mesma dose de um fármaco);
  - caracteres sociológicos (consumo de um produto, pontuações de exame);
  - caracteres psicológicos (cociente intelectual, adaptação ao meio);
  - erros de medição;
  - estatísticos amostrais, como a média.
- Toda normal é simétrica, cada uma com a sua média e desviación estándar. Para estudá-las se criou a **normal estandarizada**, que usa as puntuaciones Z.

## 2. Propriedades da curva (cátedra)
- Simétrica.
- **Asintótica**: os extremos nunca tocam o eixo horizontal.
- No centro coincidem **media, mediana e moda**.
- A área total sob a curva = 100 % dos casos (= 1).
- Os elementos centrais do modelo são a média e a variância (ou σ).
- Por simetria, o eixo em x = μ deixa área 0,5 à esquerda e 0,5 à direita.
- Regra empírica (exercício 7 da cátedra):
  - μ ± σ → 68,27 %;
  - μ ± 2σ → 95,45 %;
  - μ ± 3σ → 99,73 %.
  - Conferido: 0,6827 / 0,9545 / 0,9973.

## 3. Definição e padronização
- Uma normal fica definida por **μ e σ** (ou a variância): N(μ, σ). A **normal estándar** é N(0, 1).
- Para usar a tabela, transforma-se X ~ N(μ, σ) em Z ~ N(0, 1): **Z = (X − μ) / σ**.
- A tabela da cátedra dá a área **entre 0 e z** (ex.: P(0 ≤ Z ≤ 1,5) = 0,4332). Para caudas, a conta é 0,5 − área; para intervalos dos dois lados da média, soma das áreas; para intervalos do mesmo lado, diferença.

## 4. Exemplos resolvidos da cátedra (todos conferidos)

| Exemplo | Dados | Conta | Resultado |
|---|---|---|---|
| Glicose a) | μ = 80, σ² = 16 → **σ = 4** | 80–86: z = 0 a 1,5 | 0,4332 |
| Glicose b) | idem | 76,2–80: z = −0,95 a 0 | 0,3289 |
| Glicose c) | idem | < 77: z = −0,75 → 0,5 − 0,2734 | 0,2266 |
| Glicose d) | idem | 75–79: z = −1,25 e −0,25 → 0,3944 − 0,0987 | 0,2957 |
| QI a) | μ = 100, σ = 15 | P(X > 131,5): z = 2,10 → 0,5 − 0,4821 | 0,0179 (1,79 %) |
| QI b) «gênio» = 1 % superior | idem | z = 2,33 → b = 2,33·15 + 100 | 134,95 |
| Gestação a) | μ = 268, σ = 15 | P(X < 247): z = −1,40 | 0,0808 (8,08 %) |
| Gestação b) 4 % inferior | idem | z = −1,75 → a = −1,75·15 + 268 | 241,75 → **242 dias** |
| Peso mulher × homem | M: μ 60, σ 12; H: μ 70, σ 16 | >75 kg: z = 1,25; >90 kg: z = 1,25 | as duas = 0,1056 (empate) |
| Hierro sérico | μ = 100, σ = 25 | 68–110: z = −1,28 a 0,40 → 0,3997 + 0,1554 | 0,5551; em 500: **≈ 278** (ver 6) |
| Temperatura de junho | μ = 23, σ = 5 | 21–27: z = −0,4 a 0,8 → 0,4435 | × 30 dias = 13,3 → 13 dias |
| H1N1 | μ = 15, σ = 2 | 15,87 % = área abaixo de z = −1 | 13 dias |
| Exemplo 2 (sem resposta no slide) | μ = 80, σ = 14 | 65–95: z = ±1,07 → 2 × 0,3577 | 0,7154 |

- Ideia clínica que vale explorar: o mesmo z (1,25) dá a mesma probabilidade em populações diferentes. Probabilidade depende de **a quantos σ o valor está da média**, não do valor bruto.
- Problemas «inversos» (QI b, gestação b): parte-se da área para achar z na tabela, e depois x = μ + z·σ.

## 5. Exercícios do slide (sem resolução)
- **P em N(0,1):**
  - P(Z ≤ 1,28), P(Z ≥ 0,65), P(Z ≤ −1,17), P(Z ≥ −1,76);
  - a série a–n do exercício 1.
- **N(23; 3):** P(x ≤ 30), P(x ≥ 15), P(19 ≤ x ≤ 21), P(25 ≤ x ≤ 29), P(x ≤ 14).
- **Seções de Bioestadística:** tabela de 9 seções (μ e σ) para P(>9) e P(<9).
- **Pesos de 500 estudantes** (μ 70, σ 3): entre 60 e 65; >80; <64; =64; ≤64. O item «= 64» é a armadilha da variável contínua: P(X = valor exato) = 0; se a cátedra quiser contar «64 kg» como intervalo 63,5–64,5, isso é correção de continuidade, que é literatura.
- **Exame** (μ 78, σ² 36): P(>72) e a condicional P(>84 | >72).
- **QI 95–110** e esperados > 125 em 2500 pessoas.
- **Temperatura corporal** (μ 37, σ 0,5): <36,5; >36; entre 36 e 38.
- **Tempo de teste diagnóstico** (μ 20, σ 4): o enunciado está truncado no slide.

## 6. Erros/imprecisões da própria cátedra (não ensinar como estão)
1. **Hierro sérico:** 500 × 0,5551 = 277,6 → **≈ 278**, não «≈ 276» como no slide. A probabilidade 0,5551 está certa.
2. Frase «una variable aleatoria continua x debe seguir una distribución normal de media μ con valor cero y desviación estándar σ con valor de 1 es decir N(0,1) o N(μ,σ)»: mistura as duas coisas. Ensinar: toda normal é N(μ, σ); a **estándar** é o caso particular N(0, 1).
3. «Otras distribuciones como la binomial o la de Poisson son aproximaciones normales»: invertido/impreciso. Ensinar: binomial e Poisson **podem ser aproximadas** pela normal sob certas condições (n grande; literatura: np e nq ≥ 5; λ grande). Rotular como literatura.
4. Pequeno erro de sinal no exemplo da glicose a): o slide escreve z = (80 − 86)/√16 e usa 1,5. O certo é z = (86 − 80)/4 = 1,5.
