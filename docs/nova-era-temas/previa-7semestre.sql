-- =====================================================================
-- NOVA ERA · PRÉVIA PRIVADA DO 7.º SEMESTRE (só administrador) — PARA ANÁLISE · NADA EXECUTADO
-- Recomendação da coordenação no cartão final da PR #805: depois do deploy publicado da correção da troca de matéria
-- e do smoke real, abrir o LOTE PRIVADO das matérias do 7.º semestre com LAYOUT e VISUAL em 'preview' e a CANETA em 'off'.
--
-- Matérias (decisão de José, 26/11/2026; Imagenología, Bioestadística, Primeros Auxilios e Interculturalidad FORA do plano):
--   Toxicología · Anestesiología · Dermatología · Oftalmología · Ortopedia y Traumatología · Neurología
-- Semiología II (piloto) e Medicina Familiar (1.ª implantação) NÃO entram: ficam exatamente como estão.
--
-- Diferenças em relação a docs/nova-era-temas/previa-lote.sql (o lote grande de 24/11, 23 matérias):
--   a) a CANETA fica em 'off' — este lote nunca promove pen_stage;
--   b) a nota marca «[previa-7sem:…]», um marcador PRÓPRIO, para a volta deste lote não mexer no que o outro lote promoveu;
--   c) há volta POR MATÉRIA de verdade (bloco 4 de previa-7semestre-volta.sql), para rollback de uma matéria que falhe sem derrubar as outras.
--
-- Regras respeitadas (provadas por tools/qa/nova-era/previa-7semestre.test.cjs, em Postgres local):
--   1. SÓ promove coluna que está 'off' para 'preview'. Coluna em 'preview' ou 'all' NUNCA é alterada (nunca reduz nem desliga).
--   2. pen_stage NUNCA é tocado por este lote — nem na ida, nem na volta.
--   3. Linha ausente = tudo off (como no site): a linha é criada com layout/visual em 'preview' e pen em 'off'.
--   4. Anota na própria linha o que o lote mudou («[previa-7sem:layout,visual]»), preservando a nota que já existia.
--   5. A volta devolve a 'off' SOMENTE as colunas que ESTE lote promoveu e que ainda estão em 'preview'.
--   6. Ida e volta são idempotentes; matéria fora da lista nunca é tocada.
--
-- Pré-requisitos (nenhum deles é feito por este arquivo): deploy da `main` publicado · conferência agregada de acesso
-- (1 administrador, nenhuma linha em 'all') conforme docs/nova-era-temas/ATIVACAO-SO-JOSE-7-SEMESTRE.md · autorização de José.
-- Rodar no Supabase → SQL Editor, UM bloco por vez (0, depois 1, depois 2). Matéria fora de CANDIDATAS no rm-pilot.js nunca monta nada.
-- =====================================================================

-- 0) VER O QUE O LOTE FARIA (só leitura; rodar antes)
with alvo(slug) as (values ('anestesiologia'), ('dermatologia'), ('neurologia'), ('oftalmologia'), ('ortopedia'), ('toxicologia'))
select a.slug,
       coalesce(r.layout_stage, 'off') as layout_hoje, coalesce(r.pen_stage, 'off') as pen_hoje, coalesce(r.visual_stage, 'off') as visual_hoje,
       concat_ws(',', case when coalesce(r.layout_stage, 'off') = 'off' then 'layout' end,
                      case when coalesce(r.visual_stage, 'off') = 'off' then 'visual' end) as o_lote_vai_promover,
       'pen fica como está' as caneta
from alvo a left join public.rm_materia_rollout r on r.slug = a.slug
order by a.slug;

-- 1) LIGAR (prévia só para o administrador: layout + visual; caneta OFF; preserva tudo que já estiver em preview/all)
with alvo(slug) as (values ('anestesiologia'), ('dermatologia'), ('neurologia'), ('oftalmologia'), ('ortopedia'), ('toxicologia'))
insert into public.rm_materia_rollout as r (slug, layout_stage, pen_stage, visual_stage, nota, atualizado_em)
select slug, 'preview', 'off', 'preview', '[previa-7sem:layout,visual]', now() from alvo
on conflict (slug) do update set
  layout_stage = case when r.layout_stage = 'off' then 'preview' else r.layout_stage end,
  visual_stage = case when r.visual_stage = 'off' then 'preview' else r.visual_stage end,
  pen_stage    = r.pen_stage,
  nota = case when 'off' in (r.layout_stage, r.visual_stage)
              then btrim(coalesce(r.nota, '') || ' [previa-7sem:' ||
                   concat_ws(',', case when r.layout_stage = 'off' then 'layout' end,
                                  case when r.visual_stage = 'off' then 'visual' end) || ']')
              else r.nota end,
  atualizado_em = case when 'off' in (r.layout_stage, r.visual_stage) then now() else r.atualizado_em end;

-- 2) VER o estado
select slug, layout_stage, pen_stage, visual_stage, nota, atualizado_em from public.rm_materia_rollout order by slug;

-- A VOLTA (toda e por matéria) está em previa-7semestre-volta.sql (arquivo separado; não rode os dois juntos).
