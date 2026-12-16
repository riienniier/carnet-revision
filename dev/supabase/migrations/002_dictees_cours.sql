-- 16/12/2026 : collections pour les dictées et les photos de cours
alter table public.docs drop constraint if exists docs_coll_check;
alter table public.docs add constraint docs_coll_check check (coll in ('evaluations','revisions','resultats','progres','dictees','cours'));
