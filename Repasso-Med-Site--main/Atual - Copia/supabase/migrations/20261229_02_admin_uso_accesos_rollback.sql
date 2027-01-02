/* ROLLBACK de 20261229_02_admin_uso_accesos.sql
   Apaga a medição de tempo por visita. access_log e user_sessions não mudam. */
drop trigger if exists access_visits_latido on public.user_sessions;
drop function if exists public.access_visits_latido();
drop function if exists public.admin_acc_uso(text);
drop table if exists public.access_visits;
drop index if exists public.access_log_created_idx;
notify pgrst, 'reload schema';
