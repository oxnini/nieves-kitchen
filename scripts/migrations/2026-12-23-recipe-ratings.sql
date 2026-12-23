-- 2026-12-23: star ratings and comments on recipes.
-- Run on Supabase via SQL Editor. Safe to re-run.
--
-- One rating per cook per recipe, and only for a recipe they have logged as
-- cooked. Stars count at once; a comment shows only after it is approved: set
-- comment_status to 'approved' (or 'hidden') in the Table Editor.

create table if not exists public.recipe_ratings (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  recipe_slug    text not null,
  stars          smallint not null check (stars between 1 and 5),
  name           text check (char_length(name) <= 40),
  comment        text check (char_length(comment) <= 1000),
  comment_status text not null default 'pending'
                 check (comment_status in ('pending', 'approved', 'hidden')),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  unique (user_id, recipe_slug)
);

create index if not exists recipe_ratings_slug_idx on public.recipe_ratings(recipe_slug);

alter table public.recipe_ratings enable row level security;

-- Cooks never touch comment_status or the dates: they have no right to write
-- those columns. Everyone else's rows are reached only through the function
-- below, which leaves out who wrote them.
revoke all on public.recipe_ratings from anon, authenticated;
grant select, delete on public.recipe_ratings to authenticated;
grant insert (user_id, recipe_slug, stars, name, comment) on public.recipe_ratings to authenticated;
grant update (user_id, recipe_slug, stars, name, comment) on public.recipe_ratings to authenticated;

drop policy if exists "ratings_select_own" on public.recipe_ratings;
create policy "ratings_select_own" on public.recipe_ratings
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "ratings_insert_own_cooked" on public.recipe_ratings;
create policy "ratings_insert_own_cooked" on public.recipe_ratings
  for insert to authenticated with check (
    auth.uid() = user_id
    and exists (select 1 from public.recipes r where r.slug = recipe_slug)
    and exists (
      select 1 from public.passport_stamps s
      where s.user_id = auth.uid() and s.recipe_slug = recipe_ratings.recipe_slug
    )
  );

drop policy if exists "ratings_update_own" on public.recipe_ratings;
create policy "ratings_update_own" on public.recipe_ratings
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "ratings_delete_own" on public.recipe_ratings;
create policy "ratings_delete_own" on public.recipe_ratings
  for delete to authenticated using (auth.uid() = user_id);

-- New or changed words go back to waiting. A change of stars alone does not.
create or replace function public.recipe_rating_before_write()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.name := nullif(btrim(new.name), '');
  new.comment := nullif(btrim(new.comment), '');
  new.updated_at := now();
  if tg_op = 'INSERT' then
    new.comment_status := 'pending';
  else
    new.user_id := old.user_id;
    new.recipe_slug := old.recipe_slug;
    new.created_at := old.created_at;
    if new.comment is distinct from old.comment or new.name is distinct from old.name then
      new.comment_status := 'pending';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists recipe_ratings_before_write_trg on public.recipe_ratings;
create trigger recipe_ratings_before_write_trg
  before insert or update on public.recipe_ratings
  for each row execute function public.recipe_rating_before_write();

-- Taking back the last cook of a recipe takes its rating with it.
create or replace function public.recipe_rating_follow_stamp()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.recipe_ratings r
  where r.user_id = old.user_id and r.recipe_slug = old.recipe_slug
    and not exists (
      select 1 from public.passport_stamps s
      where s.user_id = old.user_id and s.recipe_slug = old.recipe_slug
    );
  return null;
end;
$$;

drop trigger if exists passport_stamps_rating_trg on public.passport_stamps;
create trigger passport_stamps_rating_trg
  after delete on public.passport_stamps
  for each row execute function public.recipe_rating_follow_stamp();

-- What anyone may see: the count, the average and the approved comments.
create or replace function public.recipe_ratings_public(p_slug text)
returns json language sql stable security definer set search_path = '' as $$
  select json_build_object(
    'count', count(*),
    'average', avg(r.stars)::float8,
    'comments', coalesce((
      select json_agg(c) from (
        select a.stars, a.name, a.comment, a.created_at::date as date
        from public.recipe_ratings a
        where a.recipe_slug = p_slug and a.comment_status = 'approved' and a.comment is not null
        order by a.created_at desc
        limit 20
      ) c
    ), '[]'::json)
  )
  from public.recipe_ratings r
  where r.recipe_slug = p_slug;
$$;

revoke all on function public.recipe_ratings_public(text) from public;
grant execute on function public.recipe_ratings_public(text) to anon, authenticated;
revoke all on function public.recipe_rating_follow_stamp() from public, anon, authenticated;
