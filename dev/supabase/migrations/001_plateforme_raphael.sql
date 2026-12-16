-- Plateforme de révision de Raphaël : remplace l'ancien contenu ScolarIA.

-- 1. Vider l'ancien schéma public (tables, vues, fonctions de l'ancien projet commercial)
do $$
declare r record;
begin
  for r in select tablename from pg_tables where schemaname = 'public' loop
    execute format('drop table if exists public.%I cascade', r.tablename);
  end loop;
  for r in select viewname from pg_views where schemaname = 'public' loop
    execute format('drop view if exists public.%I cascade', r.viewname);
  end loop;
  for r in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.prokind = 'f' loop
    execute format('drop function if exists %s cascade', r.sig);
  end loop;
end $$;

-- 2. Élèves (le compte de l'élève + son parent)
create table public.eleves (
  id uuid primary key references auth.users(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  prenom text not null check (char_length(prenom) between 1 and 40),
  classe text not null default '3e' check (classe in ('5e','4e','3e')),
  created_at timestamptz not null default now()
);
create index on public.eleves(parent_id);

-- Qui peut voir les données d'un élève : l'élève lui-même ou son parent
create or replace function public.peut_voir(e uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select e = auth.uid() or exists (select 1 from public.eleves where id = e and parent_id = auth.uid());
$$;
revoke all on function public.peut_voir(uuid) from public;
grant execute on function public.peut_voir(uuid) to authenticated;

-- 3. Documents (copies analysées, fiches, tests, résultats, progression), au format souple de l'application
create table public.docs (
  coll text not null check (coll in ('evaluations','revisions','resultats','progres')),
  id text not null,
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (coll, id)
);
create index on public.docs(eleve_id, coll);

-- 4. Journal des appels à l'IA (suivi par le parent)
create table public.journal_ia (
  id bigint generated always as identity primary key,
  eleve_id uuid not null references public.eleves(id) on delete cascade,
  user_id uuid not null,
  nature text not null,
  modele text,
  statut text not null,
  tokens_in int default 0,
  tokens_out int default 0,
  extrait text,
  created_at timestamptz not null default now()
);
create index on public.journal_ia(eleve_id, created_at desc);

-- 5. Sécurité ligne par ligne
alter table public.eleves enable row level security;
alter table public.docs enable row level security;
alter table public.journal_ia enable row level security;

create policy eleves_lire on public.eleves for select to authenticated
  using (id = (select auth.uid()) or parent_id = (select auth.uid()));
create policy eleves_modifier on public.eleves for update to authenticated
  using (parent_id = (select auth.uid())) with check (parent_id = (select auth.uid()));

create policy docs_lire on public.docs for select to authenticated using (public.peut_voir(eleve_id));
create policy docs_ajouter on public.docs for insert to authenticated with check (public.peut_voir(eleve_id));
create policy docs_modifier on public.docs for update to authenticated using (public.peut_voir(eleve_id)) with check (public.peut_voir(eleve_id));
create policy docs_supprimer on public.docs for delete to authenticated using (public.peut_voir(eleve_id));

create policy journal_lire on public.journal_ia for select to authenticated using (public.peut_voir(eleve_id));

-- 6. Stockage des photos de copies (privé, un dossier par élève)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('copies', 'copies', false, 8388608, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists copies_lire on storage.objects;
drop policy if exists copies_ajouter on storage.objects;
drop policy if exists copies_supprimer on storage.objects;
create policy copies_lire on storage.objects for select to authenticated
  using (bucket_id = 'copies' and public.peut_voir(((storage.foldername(name))[1])::uuid));
create policy copies_ajouter on storage.objects for insert to authenticated
  with check (bucket_id = 'copies' and public.peut_voir(((storage.foldername(name))[1])::uuid));
create policy copies_supprimer on storage.objects for delete to authenticated
  using (bucket_id = 'copies' and public.peut_voir(((storage.foldername(name))[1])::uuid));
