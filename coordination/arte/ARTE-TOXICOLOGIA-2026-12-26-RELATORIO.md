# Arte editorial de Toxicología (#1254) — relatório de integração

**Data:** 26/12/2026 · Claude 4 (rodada horária)
**Fonte:** Drive «Repasso Med – Ilustrações» › `Toxicología` (`1cIFOSiCE_7kosPnXieisqFx4XYzVlJeO`), entregue pelo Work em 25/12 22:35 UTC. O Work não abriu PR → o gerente auditou e abriu (§5 item 12).

## O que entra
Só arquivos novos em `Repasso-Med-Site--main/Atual - Copia/assets/art/toxicologia/`: `capa.webp` (1600×900), `bloco-01…16.webp` (1200×800), `lateral-01…03.webp` (600×600) e `LEIA-ME.txt` (texto do Work). Bytes idênticos aos do Drive (tamanhos conferidos um a um). Nenhum HTML/CSS/JS muda: as imagens **não aparecem no site** até uma PR de layout ligá-las (padrão #1312/#1355, só no preview do administrador).

## Auditoria
- Os 16 ids do LEIA-ME (`toxb01`…`toxb16`) existem em `netlify/functions/materias-privadas/toxicologia.html`, um bloco cada, na mesma ordem dos temas.
- Auditoria visual das 20 imagens: tema coerente com cada bloco; **nenhum texto desenhado**; nenhum erro anatômico relevante (rins com ureteres, fígado com vesícula na face inferior, cérebro com cerebelo e tronco, neurônio com axônio mielinizado). Estilizações aceitáveis: corpo do bloco 01 esquemático; aracnídeos do bloco 08 em silhueta.
- Sem fotos de pessoas reais, marcas ou logotipos.

## Pendências
- Ligar ao layout (PR de código própria), quando José quiser.
