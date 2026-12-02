-- =====================================================================
-- NOVA ERA · VOLTA DA PRÉVIA DO 7.º SEMESTRE — PARA ANÁLISE · NADA EXECUTADO
-- Arquivo SEPARADO de propósito: se alguém colar «o arquivo inteiro» do lote no SQL Editor, a volta não roda junto.
-- Devolve a 'off' SÓ as colunas que ESTE lote promoveu (marcador «[previa-7sem:…]» na nota) E que ainda estão em 'preview'.
-- Nunca toca em 'all', nem em pen_stage, nem em coluna que já estava em preview/all antes do lote, nem no marcador
-- «[previa-lote:…]» do lote grande de 24/11, nem em matéria sem o marcador deste lote. Idempotente.
--
-- ROLLBACK POR MATÉRIA: use o bloco 4 (uma matéria por vez) quando UMA das seis apresentar defeito na prévia.
-- As outras cinco continuam em prévia; é a forma recomendada no cartão final da #805 para «rollback por matéria».
-- =====================================================================

-- 3) VOLTA DE TODO O LOTE (as seis matérias de uma vez)
update public.rm_materia_rollout r set
  layout_stage = case when r.nota like '%[previa-7sem:%layout%]%' and r.layout_stage = 'preview' then 'off' else r.layout_stage end,
  visual_stage = case when r.nota like '%[previa-7sem:%visual%]%' and r.visual_stage = 'preview' then 'off' else r.visual_stage end,
  nota = nullif(btrim(regexp_replace(r.nota, '\s*\[previa-7sem:[a-z,]*\]', '', 'g')), ''),
  atualizado_em = now()
where r.nota like '%[previa-7sem:%';

-- 4) ROLLBACK DE UMA MATÉRIA SÓ (mesma regra; troque o slug. Um slug por execução.)
--    Slugs válidos: anestesiologia · dermatologia · neurologia · oftalmologia · ortopedia · toxicologia
update public.rm_materia_rollout r set
  layout_stage = case when r.nota like '%[previa-7sem:%layout%]%' and r.layout_stage = 'preview' then 'off' else r.layout_stage end,
  visual_stage = case when r.nota like '%[previa-7sem:%visual%]%' and r.visual_stage = 'preview' then 'off' else r.visual_stage end,
  nota = nullif(btrim(regexp_replace(r.nota, '\s*\[previa-7sem:[a-z,]*\]', '', 'g')), ''),
  atualizado_em = now()
where r.nota like '%[previa-7sem:%' and r.slug = 'dermatologia';

-- 5) VER o estado depois da volta
select slug, layout_stage, pen_stage, visual_stage, nota, atualizado_em from public.rm_materia_rollout order by slug;
