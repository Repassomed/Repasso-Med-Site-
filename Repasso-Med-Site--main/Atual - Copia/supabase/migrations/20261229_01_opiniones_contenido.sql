/* =====================================================================
   REPASSO MED · OPINIONES DE LOS ALUMNOS SOBRE EL CONTENIDO
   20261229_01_opiniones_contenido.sql

   ADITIVA e IDEMPOTENTE. Cria UMA tabela nova e quatro funções. Não altera
   nenhuma tabela existente. Rollback: 20261229_01_..._rollback.sql

   O QUE FAZ
     No meio do resumo de cada bloco, e no meio das questões «Basada en
     preguntas de examen», o aluno responde com UM clique:
       1 No me sirvió · 2 No me gustó · 3 Regular · 4 Bueno · 5 Muy bueno
     Se clica em 1 ou 2, pode escrever uma sugestão.

   UMA RESPOSTA POR ALUNO E LUGAR
     (user_id, subject_slug, block_id, lugar) é único: mudar de opinião troca
     a resposta, não soma outra. Assim ninguém pesa duas vezes na média.

   A SUGESTÃO TAMBÉM ENTRA EM `feedback`
     É a caixa que o administrador já lê e responde («Sugerencias de los
     alumnos»); a resposta chega ao aluno em «Mis mensajes». Se essa inserção
     falhar (p. ex. o limite de envios seguidos), o comentário continua
     guardado aqui e aparece na aba Opiniones: nada se perde.

   ACESSO
     RLS ligado e SEM policy: a tabela só é tocada pelas funções abaixo.
       mis_opiniones / opinar            → o próprio aluno (auth.uid())
       admin_opiniones_* → exigem is_admin()

   ENQUANTO ESTA MIGRATION NÃO RODAR, o site não mostra os botões e a aba do
   painel avisa que falta rodá-la. Nada quebra.
   ===================================================================== */

create table if not exists public.content_ratings (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  subject_slug  text not null,
  block_id      text not null,
  block_titulo  text,
  lugar         text not null,
  valor         smallint not null,
  variante      smallint not null default 1,
  comentario    text,
  comentario_en timestamptz,
  feedback_id   uuid references public.feedback(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint content_ratings_uno_por_lugar unique (user_id, subject_slug, block_id, lugar),
  constraint content_ratings_lugar_valid check (lugar in ('resumen', 'examen')),
  constraint content_ratings_valor_valid check (valor between 1 and 5),
  constraint content_ratings_variante_valid check (variante between 1 and 4),
  constraint content_ratings_len_valid check (length(coalesce(comentario, '')) <= 2000)
);

comment on table public.content_ratings is
  'Opinion del alumno (1 a 5) por materia, bloque y lugar (resumen | examen). Una por alumno y lugar. Solo se accede por funciones.';

create index if not exists content_ratings_fecha_idx   on public.content_ratings (updated_at desc);
create index if not exists content_ratings_materia_idx on public.content_ratings (subject_slug, updated_at desc);

alter table public.content_ratings enable row level security;
revoke all on table public.content_ratings from public, anon, authenticated;


/* ------------------------------------------------ 1 · ALUNO: ler as suas */
create or replace function public.mis_opiniones(p_slug text)
returns json
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(json_agg(json_build_object(
           'bloque', r.block_id, 'lugar', r.lugar, 'valor', r.valor,
           'con_comentario', r.comentario is not null)), '[]'::json)
    from public.content_ratings r
   where r.user_id = auth.uid() and r.subject_slug = p_slug;
$$;


/* ------------------------------------------- 2 · ALUNO: opinar / comentar */
create or replace function public.opinar(
  p_slug       text,
  p_bloque     text,
  p_titulo     text,
  p_lugar      text,
  p_valor      int,
  p_variante   int  default 1,
  p_comentario text default null
) returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid  uuid := auth.uid();
  v_tit  text := left(btrim(coalesce(p_titulo, '')), 160);
  v_com  text := nullif(left(btrim(coalesce(p_comentario, '')), 2000), '');
  v_id   uuid;
  v_fb   uuid;
  v_nom  text;
  v_mail text;
begin
  if v_uid is null then
    raise exception 'sin sesión' using errcode = '42501';
  end if;

  select p.full_name, p.email into v_nom, v_mail
    from public.profiles p where p.id = v_uid and p.is_active;
  if not found then
    raise exception 'cuenta no activa' using errcode = '42501';
  end if;

  /* só opina sobre a matéria quem tem acesso vigente a ela (ou o administrador) */
  if not public.is_admin() and not exists (
    select 1 from public.user_subjects us
     where us.user_id = v_uid and us.subject_slug = p_slug
       and (us.expires_at is null or us.expires_at > now())
  ) then
    raise exception 'sin acceso a la materia' using errcode = '42501';
  end if;

  if p_bloque is null or p_bloque !~ '^[A-Za-z0-9_-]{1,80}$' then
    raise exception 'bloque inválido' using errcode = '22023';
  end if;

  /* teto: nenhuma matéria tem tantos blocos; evita encher a tabela com ids inventados */
  if (select count(*) from public.content_ratings r
       where r.user_id = v_uid and r.subject_slug = p_slug) >= 200
     and not exists (select 1 from public.content_ratings r
       where r.user_id = v_uid and r.subject_slug = p_slug
         and r.block_id = p_bloque and r.lugar = p_lugar) then
    raise exception 'Demasiadas opiniones' using errcode = '54000';
  end if;

  insert into public.content_ratings as r
         (user_id, subject_slug, block_id, block_titulo, lugar, valor, variante, comentario, comentario_en)
  values (v_uid, p_slug, p_bloque, nullif(v_tit, ''), p_lugar, p_valor, coalesce(p_variante, 1),
          v_com, case when v_com is not null then now() end)
  on conflict (user_id, subject_slug, block_id, lugar) do update
     set valor         = excluded.valor,
         variante      = excluded.variante,
         block_titulo  = coalesce(excluded.block_titulo, r.block_titulo),
         comentario    = coalesce(excluded.comentario, r.comentario),
         comentario_en = coalesce(excluded.comentario_en, r.comentario_en),
         updated_at    = now()
  returning r.id into v_id;

  if v_com is not null then
    begin
      insert into public.feedback (user_id, nombre, email, subject_slug, mensaje)
      values (v_uid, nullif(v_nom, ''), v_mail, p_slug,
              '[' || coalesce(nullif(v_tit, ''), p_bloque) || ' · ' ||
              case p_lugar when 'examen' then 'Preguntas de examen' else 'Resumen' end || ' · ' ||
              (array['No me sirvió','No me gustó','Regular','Bueno','Muy bueno'])[p_valor] || '] ' || v_com)
      returning id into v_fb;
      update public.content_ratings set feedback_id = v_fb where id = v_id;
    exception when others then
      v_fb := null;   -- o comentário já está guardado em content_ratings
    end;
  end if;

  return json_build_object('ok', true, 'valor', p_valor, 'comentario', v_com is not null);
end;
$$;


/* ------------------------------------------- 3 · ADMIN: números agregados
   `p_dias` null = todo o período. As respostas de contas administradoras não
   entram nas porcentagens; voltam contadas à parte em `pruebas_admin`. */
create or replace function public.admin_opiniones_resumen(p_dias int default null)
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
declare v_out json;
begin
  if not public.is_admin() then
    raise exception 'no autorizado' using errcode = '42501';
  end if;

  with base as (
    select r.*, coalesce(p.is_admin, false) as es_admin
      from public.content_ratings r
      join public.profiles p on p.id = r.user_id
     where p_dias is null or r.updated_at >= now() - make_interval(days => p_dias)
  ), al as (select * from base where not es_admin)
  select json_build_object(
    'alumnos',       (select count(distinct user_id)::int from al),
    'pruebas_admin', (select count(*)::int from base where es_admin),
    'materias', coalesce((
      select json_agg(json_build_object('slug', x.subject_slug, 'nombre', coalesce(s.name, x.subject_slug), 'alumnos', x.n))
        from (select subject_slug, count(distinct user_id)::int as n from al group by 1) x
        left join public.subjects s on s.slug = x.subject_slug), '[]'::json),
    'filas', coalesce((
      select json_agg(json_build_object('slug', y.subject_slug, 'bloque', y.block_id, 'titulo', y.titulo,
                                        'lugar', y.lugar, 'valor', y.valor, 'n', y.n))
        from (select subject_slug, block_id, lugar, valor, max(block_titulo) as titulo, count(*)::int as n
                from al group by 1, 2, 3, 4) y), '[]'::json)
  ) into v_out;
  return v_out;
end;
$$;


/* ------------------------------------------- 4 · ADMIN: sugestões escritas */
create or replace function public.admin_opiniones_comentarios(
  p_dias  int  default null,
  p_slug  text default null,
  p_limit int  default 100
) returns json
language plpgsql
stable
security definer
set search_path = public
as $$
declare v_out json;
begin
  if not public.is_admin() then
    raise exception 'no autorizado' using errcode = '42501';
  end if;

  select coalesce(json_agg(c order by c.fecha desc), '[]'::json) into v_out
    from (
      select r.id, r.subject_slug as slug, coalesce(s.name, r.subject_slug) as materia,
             r.block_id as bloque, r.block_titulo as titulo, r.lugar, r.valor,
             r.comentario, r.comentario_en as fecha, r.feedback_id,
             p.full_name as nombre, p.email, coalesce(p.is_admin, false) as es_admin
        from public.content_ratings r
        join public.profiles p on p.id = r.user_id
        left join public.subjects s on s.slug = r.subject_slug
       where r.comentario is not null
         and (p_slug is null or r.subject_slug = p_slug)
         and (p_dias is null or r.updated_at >= now() - make_interval(days => p_dias))
       order by r.comentario_en desc
       limit greatest(1, least(coalesce(p_limit, 100), 500))
    ) c;
  return v_out;
end;
$$;


/* ------------------------------------------------------------ PERMISSÕES */
revoke all on function public.mis_opiniones(text)                                   from public, anon;
revoke all on function public.opinar(text, text, text, text, int, int, text)        from public, anon;
revoke all on function public.admin_opiniones_resumen(int)                          from public, anon;
revoke all on function public.admin_opiniones_comentarios(int, text, int)           from public, anon;
grant execute on function public.mis_opiniones(text)                                to authenticated;
grant execute on function public.opinar(text, text, text, text, int, int, text)     to authenticated;
grant execute on function public.admin_opiniones_resumen(int)                       to authenticated;
grant execute on function public.admin_opiniones_comentarios(int, text, int)        to authenticated;

notify pgrst, 'reload schema';
