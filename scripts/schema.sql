create table if not exists public.recipes (
  id                    uuid primary key default gen_random_uuid(),
  slug                  text unique not null,
  title                 text not null,
  country               text,
  region                text,
  description           text,
  attribution           text,
  ingredients           jsonb not null default '[]',
  steps                 jsonb not null default '[]',
  tags                  text[] not null default '{}',
  image_url             text not null default '',
  images                jsonb not null default '[]',
  time_active           int not null,
  time_total            int not null,
  time_resting          int,
  yield                 text,
  equipment             text[],
  is_vegetarian         boolean not null default false,
  is_vegan              boolean not null default false,
  is_gluten_free        boolean not null default false,
  is_dairy_free         boolean not null default false,
  servings              int not null,
  difficulty            text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
  category              text not null check (category in ('main', 'breakfast', 'dessert', 'drink', 'side')),
  coordinates           jsonb,
  is_fusion             boolean not null default false,
  inspired_by           text[],
  quote                 text not null,
  nutrition             jsonb not null,
  flavor_profile        jsonb not null,
  headnote_ingredients  text,
  headnote_instructions text,
  tips                  text[],
  notes                 text[],
  substitutions         text[],
  variations            text[],
  storage               text,
  dropcap               boolean not null default false,
  influences            text[] not null default '{}',
  is_sunnah             boolean not null default false,
  featured_ingredients  text[] not null default '{}',
  created_at            timestamptz not null default now(),
  constraint recipes_region_check check (region in (
    'Western Europe',
    'Eastern Europe',
    'East Asia',
    'Southeast Asia',
    'South Asia',
    'Middle East',
    'North Africa',
    'Sub-Saharan Africa',
    'North America',
    'South America',
    'Oceania'
  ))
);

create index if not exists recipes_region_idx
  on public.recipes (region);

create index if not exists recipes_country_idx
  on public.recipes (country);

create index if not exists recipes_influences_idx
  on public.recipes using gin (influences);

alter table public.recipes enable row level security;

create policy "Public can read recipes"
  on public.recipes
  for select
  to anon, authenticated
  using (true);

create table if not exists public.passport_stamps (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  recipe_slug    text not null,
  recipe_country text,
  cooked_at      timestamptz not null default now()
);

create index if not exists passport_stamps_user_idx
  on public.passport_stamps(user_id);

create index if not exists passport_stamps_user_country_idx
  on public.passport_stamps(user_id, recipe_country);

alter table public.passport_stamps enable row level security;

create policy "stamps_select_own"
  on public.passport_stamps
  for select
  using (auth.uid() = user_id);

create policy "stamps_insert_own"
  on public.passport_stamps
  for insert
  with check (auth.uid() = user_id);

create policy "stamps_delete_own"
  on public.passport_stamps
  for delete
  using (auth.uid() = user_id);

-- Ratings (folded in from migrations/2026-12-23-recipe-ratings.sql)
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

-- One number per day, per thing, per recipe (or per search that found nothing).
-- Nothing about who: no user id, address, device or time of day.
create table if not exists public.site_counts (
  day    date not null default (now() at time zone 'Europe/London')::date,
  name   text not null check (name in ('recipe_open', 'cook_start', 'save', 'share', 'cooked', 'search_miss')),
  detail text not null check (char_length(detail) between 1 and 100),
  n      integer not null default 1,
  primary key (day, name, detail)
);

alter table public.site_counts enable row level security;
-- No policies: visitors can neither read nor write the table, only call the
-- function below, which can do nothing but add one.
revoke all on public.site_counts from anon, authenticated;
grant select on public.site_counts to service_role;

create or replace function public.count_event(p_name text, p_detail text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_day    date := (now() at time zone 'Europe/London')::date;
  v_detail text := lower(btrim(p_detail));
begin
  if p_name is null or v_detail is null then return; end if;

  if p_name in ('recipe_open', 'cook_start', 'save', 'share', 'cooked') then
    if not exists (select 1 from public.recipes r where r.slug = v_detail) then return; end if;
  elsif p_name = 'search_miss' then
    -- Never keep what looks like an email address or a phone number.
    if char_length(v_detail) not between 3 and 60 or v_detail ~ '@' or regexp_replace(v_detail, '[ ()+.-]', '', 'g') ~ '[0-9]{5}' then return; end if;
    -- At most 300 different searches a day, so nobody can fill the table.
    if not exists (select 1 from public.site_counts c where c.day = v_day and c.name = p_name and c.detail = v_detail)
       and (select count(*) from public.site_counts c where c.day = v_day and c.name = p_name) >= 300 then return; end if;
  else
    return;
  end if;

  insert into public.site_counts as c (day, name, detail) values (v_day, p_name, v_detail)
  on conflict (day, name, detail) do update set n = least(c.n + 1, 1000000);
end;
$$;

revoke all on function public.count_event(text, text) from public;
grant execute on function public.count_event(text, text) to anon, authenticated;
