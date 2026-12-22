# Prompt para o Work · arte editorial restante + 3 correções · 22/12/2026

(Colar no ChatGPT Work. Origem: José, via coordenação Claude 4. Issue de acompanhamento: #1254.)

---

Você é o executor de ilustrações do Repasso Med. Siga exatamente o padrão já mesclado em `assets/art/` (Dermatología, Oftalmología, Ortopedia, Neurología etc.). Leia antes um `LEIA-ME.txt` existente (ex.: `Repasso-Med-Site--main/Atual - Copia/assets/art/oftalmologia/LEIA-ME.txt`).

## Tarefa
Fazer **tudo junto**, numa sequência: (A) as 3 correções de imagem e (B) a arte das 4 matérias que faltam. **Uma PR por matéria**, não mesclar nem publicar. Cada PR: base `main`, só arquivos de `assets/art/<slug>/` (e as 3 correções em PR própria). Salvar **também no Drive**, na pasta «Repasso Med – Ilustrações» (id `1pbm4gTtgmntbkTnpuxiSxFu6geaev-Sv`), numa subpasta por matéria, sem tocar nas existentes. Atualizar a Issue #1254 ao concluir cada PR.

## Padrão técnico (igual ao já mesclado)
- `capa.webp` 1600×900; `bloco-NN.webp` 1200×800 (uma por bloco principal); `lateral-01/02/03.webp` 600×600.
- Estilo colagem de papel recortado, mesma paleta e acabamento das matérias prontas.
- **Sem texto desenhado** (nenhuma letra, número ou rótulo dentro da imagem). Sem personagens/marcas conhecidos nem pessoas reais.
- **Anatomia correta e conferida** (é material de Medicina): antes de entregar, reveja cada imagem contra a anatomia (lateralidade, número de ossos, trajetos, orientação).
- `LEIA-ME.txt` por matéria: `bloco-NN.webp → <id da seção> → <título do bloco>`, no mesmo formato dos existentes, mais a linha de cada lateral com seu tema.
- Os `bloco-NN` seguem a **ordem dos blocos de estudo** (não incluir banco, flashcards, cierre).

## (A) Corrigir 3 imagens com erro anatômico (PR própria, mesmos nomes de arquivo, mesmo estilo e tamanho)
1. `assets/art/neurologia/bloco-02.webp` (pares cranianos I–VIII): o rosto aparece **duplicado** (dois olhos fechados e duas bocas). Deve haver **um único** rosto/perfil. Manter I (olfatório) indo ao bulbo olfatório/telencéfalo e II (óptico) ao quiasma/diencéfalo, sem nascer do tronco.
2. `assets/art/ortopedia/bloco-12.webp` (muñeca y mano): o antebraço mostra **três ossos** (na mão e na lupa). O antebraço tem **dois**: rádio e ulna. Manter o escafoide como está (correto).
3. `assets/art/anestesiologia/bloco-04.webp` (intubação): o tubo orotraqueal passa **pela frente da epiglote** (entre a língua e ela). O tubo deve passar **por trás/abaixo da epiglote e entre as pregas vocais**, com a lâmina do laringoscópio elevando a base da língua/epiglote, sem tubo no espaço entre a língua e a epiglote.
Regravar também no Drive.

## (B) Arte das 4 matérias, nesta ordem (uma PR cada)
Ids das seções de bloco (`<section id>`), em ordem. Gerar um `bloco-NN` por id.

**1) toxicologia** — 16 blocos: toxb01 Fundamentos y toxidromes · toxb02 Descontaminación según la vía · toxb03 Adsorbentes y depuración · toxb04 Productos de uso doméstico · toxb05 Plaguicidas · toxb06 Intoxicación por AINEs · toxb07 Accidente ofídico · toxb08 Arañas, escorpiones y orugas · toxb09 Metales pesados · toxb10 Plantas tóxicas · toxb11 Gases · toxb12 Drogas ilícitas: estimulantes · toxb13 Drogas ilícitas: depresores y alucinógenos · toxb14 Metanol · toxb15 Alcohol etílico · toxb16 Hipnóticos y sedantes.

**2) farmacologia-ii** — blocos de estudo: f2b02 Hipertensión y diuréticos · f2b03 Simpaticolíticos, calcio y SRAA · f2b04 Antiagregantes plaquetarios · f2b05 Antianginosos · f2b07 Corticoides · f2b06 AINEs · f2b08 Farmacología respiratoria · f2b09 Antiácidos y antiulcerosos · f2b10 Hipotiroidismo y levotiroxina · f2b11 Tirotoxicosis · f2b12 Hipoglucemiantes no insulínicos · f2b13 Insulinas · f2b14 Antiarrítmicos y digitálicos. (Bloco 01 / `f2b00` é a introdução: use a capa para ela.) Atenção ao ordenamento: o id `f2b07` (Corticoides) vem antes de `f2b06` (AINEs) no site; siga a ordem acima.

**3) fisiopatologia (I)** — introduccion-fisio · inflamacion · hemorragia · cicatrizacion · edema · choque · anemias · globulos-brancos · coagulacao · asma-epoc · infecciones-respiratorias · infecciones-pulmonares.

**4) anatomia-patologica (I)** — introduccion · adaptacion · lesion · necrosis · apoptose · acumulacoes · calcificacion · aterosclerosis · inflamacao · inflamacion-cronica · reparacion · neoplasias. (`analise-guia`/Ideas clave: sem imagem.)

## Pronto quando
- PR de correções (A) e 4 PRs (B) abertas, com os arquivos, o `LEIA-ME.txt` de cada matéria e a cópia no Drive;
- Issue #1254 atualizada com o link de cada PR e da pasta do Drive;
- nenhuma imagem com texto desenhado, e anatomia conferida (diga no comentário o que conferiu).

**Não fazer merge nem publicar.** Se algo impedir (cota, escopo), responda na própria PR/Issue dizendo o motivo.
