/* ROLLBACK de 20261229_01_opiniones_contenido.sql
   ATENÇÃO: apaga as opiniões guardadas em content_ratings. As sugestões
   escritas continuam em `feedback` (as que chegaram a entrar lá). */
drop function if exists public.admin_opiniones_comentarios(int, text, int);
drop function if exists public.admin_opiniones_resumen(int);
drop function if exists public.opinar(text, text, text, text, int, int, text);
drop function if exists public.mis_opiniones(text);
drop table if exists public.content_ratings;
notify pgrst, 'reload schema';
