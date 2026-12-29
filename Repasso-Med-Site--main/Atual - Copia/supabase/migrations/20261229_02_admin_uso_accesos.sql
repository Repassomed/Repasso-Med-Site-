/* =====================================================================
   REPASSO MED · ACCESOS: en línea, entradas, cuentas y tiempo por visita
   20261229_02_admin_uso_accesos.sql

   ADITIVA e IDEMPOTENTE. Rollback: 20261229_02_..._rollback.sql

   O QUE JÁ EXISTIA
     access_log               uma linha por ENTRADA no site → entradas totais
                              e contas distintas, com todo o histórico.
     user_sessions.last_seen  latido a cada 60 s → quem está online agora.
                              Só há UMA linha por conta, sobrescrita: não
                              guarda quanto durou cada visita.

   O QUE FALTAVA: a duração. Um gatilho em user_sessions anota cada latido em
   `access_visits`: menos de 10 min desde o último latido = a mesma visita;
   mais do que isso = visita nova. O tempo começa a ser medido no dia em que
   esta migration rodar; não há como reconstruir o passado.

   O GATILHO NUNCA ATRAPALHA O LOGIN: qualquer erro dentro dele é engolido e a
   sessão do aluno segue normal (só se perde a anotação).

   LIMITE HONESTO: uma aba aberta e esquecida continua batendo. Por isso o
   painel mostra também a MEDIANA, que não se deixa puxar por esses casos.
   ===================================================================== */

create table if not exists public.access_visits (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  started_at timestamptz not null default now(),
  last_beat  timestamptz not null default now()
);
comment on table public.access_visits is
  'Una fila por visita (latidos con menos de 10 min entre si). La escribe el trigger de user_sessions; la lee admin_acc_uso().';

create index if not exists access_visits_user_idx  on public.access_visits (user_id, last_beat desc);
create index if not exists access_visits_start_idx on public.access_visits (started_at);
create index if not exists access_log_created_idx  on public.access_log (created_at);

alter table public.access_visits enable row level security;
revoke all on table public.access_visits from public, anon, authenticated;


create or replace function public.access_visits_latido()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare v_id bigint;
begin
  begin
    select v.id into v_id from public.access_visits v
     where v.user_id = new.user_id and v.last_beat >= now() - interval '10 minutes'
     order by v.last_beat desc limit 1;
    if v_id is null then
      insert into public.access_visits (user_id) values (new.user_id);
    else
      update public.access_visits set last_beat = now() where id = v_id;
    end if;
  exception when others then
    null;
  end;
  return null;   -- AFTER trigger: o valor é ignorado
end;
$$;
revoke all on function public.access_visits_latido() from public, anon, authenticated;

drop trigger if exists access_visits_latido on public.user_sessions;
create trigger access_visits_latido
  after insert or update on public.user_sessions
  for each row execute function public.access_visits_latido();


/* Cada período é comparado com o trecho anterior DO MESMO TAMANHO: hoje até
   agora × ontem até esta mesma hora; 7 dias × os 7 anteriores; etc.
   Contas administradoras ficam fora de todos os números. */
create or replace function public.admin_acc_uso(p_tz text default 'America/Sao_Paulo')
returns json
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_tz  text := coalesce(p_tz, 'America/Sao_Paulo');
  v_hoy timestamptz;
  v_out json;
begin
  if not public.is_admin() then
    raise exception 'no autorizado' using errcode = '42501';
  end if;
  begin
    perform now() at time zone v_tz;
  exception when others then
    v_tz := 'America/Sao_Paulo';
  end;
  v_hoy := (date_trunc('day', now() at time zone v_tz)) at time zone v_tz;

  with al as (
    select p.id, p.full_name, p.email from public.profiles p where not coalesce(p.is_admin, false)
  ),
  per(k, ord, ini, ini_ant, fin_ant) as (values
    ('hoy', 1, v_hoy,                         v_hoy - interval '1 day',    now() - interval '1 day'),
    ('7d',  2, now() - interval '7 days',     now() - interval '14 days',  now() - interval '7 days'),
    ('30d', 3, now() - interval '30 days',    now() - interval '60 days',  now() - interval '30 days')
  ),
  logs as (
    select a.user_id, a.created_at from public.access_log a join al on al.id = a.user_id
     where a.created_at >= now() - interval '60 days'
  ),
  vis as (
    select v.user_id, v.started_at, extract(epoch from v.last_beat - v.started_at) / 60.0 as mins
      from public.access_visits v join al on al.id = v.user_id
     where v.started_at >= now() - interval '30 days'
  ),
  en_linea as (
    select al.full_name, al.email, s.last_seen,
           (select max(v.started_at) from public.access_visits v
             where v.user_id = s.user_id and v.last_beat >= now() - interval '10 minutes') as desde
      from public.user_sessions s join al on al.id = s.user_id
     where s.last_seen >= now() - interval '3 minutes'
  )
  select json_build_object(
    'online', (select count(*)::int from en_linea),
    'online_lista', coalesce((
      select json_agg(json_build_object('nombre', e.full_name, 'email', e.email, 'desde', e.desde))
        from (select * from en_linea order by desde nulls last, email limit 100) e), '[]'::json),
    'tiempo_desde', (select min(started_at) from public.access_visits),
    'periodos', (
      select json_agg(json_build_object(
        'k', per.k,
        'cuentas',      (select count(distinct l.user_id)::int from logs l where l.created_at >= per.ini),
        'entradas',     (select count(*)::int                  from logs l where l.created_at >= per.ini),
        'cuentas_ant',  (select count(distinct l.user_id)::int from logs l where l.created_at >= per.ini_ant and l.created_at < per.fin_ant),
        'entradas_ant', (select count(*)::int                  from logs l where l.created_at >= per.ini_ant and l.created_at < per.fin_ant),
        'visitas',      (select count(*)::int                  from vis v where v.started_at >= per.ini),
        'media_min',    (select round(avg(v.mins)::numeric, 1) from vis v where v.started_at >= per.ini),
        'mediana_min',  (select round((percentile_cont(0.5) within group (order by v.mins))::numeric, 1)
                           from vis v where v.started_at >= per.ini)
      ) order by per.ord) from per),
    'cuentas_7d', coalesce((
      select json_agg(t) from (
        select l.user_id, al.full_name as nombre, al.email, count(*)::int as entradas,
               (select round(sum(v.mins)::numeric) from vis v where v.user_id = l.user_id and v.started_at >= now() - interval '7 days') as minutos
          from logs l join al on al.id = l.user_id
         where l.created_at >= now() - interval '7 days'
         group by l.user_id, al.full_name, al.email order by entradas desc, al.email limit 20) t), '[]'::json),
    'cuentas_30d', coalesce((
      select json_agg(t) from (
        select l.user_id, al.full_name as nombre, al.email, count(*)::int as entradas,
               (select round(sum(v.mins)::numeric) from vis v where v.user_id = l.user_id) as minutos
          from logs l join al on al.id = l.user_id
         where l.created_at >= now() - interval '30 days'
         group by l.user_id, al.full_name, al.email order by entradas desc, al.email limit 20) t), '[]'::json)
  ) into v_out;
  return v_out;
end;
$$;

revoke all on function public.admin_acc_uso(text) from public, anon;
grant execute on function public.admin_acc_uso(text) to authenticated;

notify pgrst, 'reload schema';
