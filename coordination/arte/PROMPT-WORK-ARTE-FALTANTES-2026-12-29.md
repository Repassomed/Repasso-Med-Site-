WORK EXECUTAR:
Issue: #1254 · fila 5 (ilustrações que faltam para o índice geral) + correção na PR #1689
Objetivo: cada card do índice geral precisa de uma ilustração própria. Faltam 31 imagens novas e 1 correção.
Padrão: seção «Padrão técnico» de `coordination/arte/PROMPT-WORK-ARTE-RESTANTES-2026-12-22.md` e o conjunto já mesclado da própria matéria em `Repasso-Med-Site--main/Atual - Copia/assets/art/<slug>/`: colagem de papel recortado, mesma paleta e acabamento; WEBP 1200×800; sem letras, números ou rótulos desenhados; sem marcas, personagens nem pessoas reais. O assunto principal fica no centro, porque o card recorta as bordas (faixa larga no computador, quase quadrada no celular). Cada parte deve ser visualmente diferente da imagem do seu bloco principal. Ler antes a seção de cada id em `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/<slug>.html`.

A) CORREÇÃO (JÁ FEITA e mesclada na #1689 em 29/12), na branch da PR #1689 (`work/1254-art-fisiopatologia-ii-fila3-20261228`)
bloco-21.webp → fp2b21 → Meningitis: o exsudato com neutrófilos deve ficar DENTRO do espaço subaracnóideo (entre aracnoide e pia-máter, entre as trabéculas, acompanhando os sulcos), não acima da aracnoide. Ordem das camadas: crânio, dura, aracnoide, pia, córtex.

B) NOVAS, uma PR por matéria, nesta ordem. Só ADICIONAR arquivos com esta numeração; não renomear nem alterar os existentes.

1) anestesiologia (13)
bloco-10 → aneb02 → Modalidades: general, regional, local y sedación
bloco-11 → aneb03 → Anestesia general: objetivos, etapas y técnicas
bloco-12 → aneb04 → Anestesia regional: neuroeje, plexos y bloqueos periféricos
bloco-13 → aneb05 → Monitorización básica: qué mide cada aparato
bloco-14 → aneb07 → Clasificación ASA
bloco-15 → aneb08 → Riesgo cardíaco perioperatorio
bloco-16 → aneb09 → Riesgo pulmonar y pruebas complementarias
bloco-17 → aneb10 → Medicación habitual y premedicación
bloco-18 → aneb11 → Ayuno preanestésico y riesgo de aspiración
bloco-19 → aneb13 → Evaluación de la vía aérea (LEMON, 3-3-2, Mallampati, Cormack-Lehane)
bloco-20 → aneb14 → Dispositivos, ventilación con mascarilla, intubación y confirmación
bloco-21 → aneb15 → Vía aérea difícil: Plan A-B-C-D
bloco-22 → aneb17 → Complicaciones: despertar, hipotermia, bloqueo residual, pulmón, ritmo y postura

2) neurologia (12)
bloco-16 → neub02 → Lenguaje y afasias
bloco-17 → neub03 → Facies, actitud y marcha · atención
bloco-18 → neub05 → Pares craneales V, VII y VIII · la cara y el oído
bloco-19 → neub07 → Sistema motor · fuerza, tono y reflejos
bloco-20 → neub08 → Sistema sensitivo · vías y modalidades
bloco-21 → neub10 → Síndromes deficitarios y centrales
bloco-22 → neub12 → Síndromes alternos del tronco encefálico
bloco-23 → neub13 → Síndromes medulares
bloco-24 → neub15 → Síndromes periféricos y radiculares
bloco-25 → neub16 → Síndromes de la unión neuromuscular
bloco-26 → neub19 → Complemento (cefaleas, tomografía de cráneo, meningitis, encefalitis, Parkinson, esclerosis múltiple, demencias): uma composição única
bloco-27 → neub26 → Cefaleas primarias

3) dermatologia (4)
bloco-10 → dermb02 → El lenguaje de las lesiones
bloco-11 → dermb03 → Recursos diagnósticos y terapéutica
bloco-12 → dermb12 → Cáncer de piel no melanoma
bloco-13 → dermb13 → Melanoma: lo que decide es la profundidad

4) farmacologia-ii (1)
bloco-14 → f2b01 → Sistema Nervioso Autónomo y fármacos que modifican la actividad simpática

5) ortopedia (1)
bloco-17 → otb03 → Articulación, ligamento y esguince

Arquivos permitidos: só `Repasso-Med-Site--main/Atual - Copia/assets/art/<slug>/bloco-NN.webp` da lista acima e o `LEIA-ME.txt` da mesma pasta (acrescentar as linhas novas). Não tocar em `mini/`, HTML, CSS nem JS. Não fazer nada em Bioestadística nem Imagenología.
Base: main (B); branch da PR #1689 (A).
Pronto quando: correção empurrada na #1689; 5 PRs abertas; anatomia conferida imagem por imagem e descrita no comentário da PR; cópia no Drive, pasta «Repasso Med – Ilustrações» (id `1pbm4gTtgmntbkTnpuxiSxFu6geaev-Sv`), na subpasta de cada matéria; #1254 atualizada com os links.
Não fazer merge nem publicar.
