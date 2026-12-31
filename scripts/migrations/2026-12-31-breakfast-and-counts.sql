-- 2026-12-31: a breakfast category, and daily counts of what visitors use.
-- Run on Supabase via SQL Editor. Safe to re-run. Deploy the code first (older
-- code drops a recipe whose category it does not know), then run this, then
-- `npm run seed:recipes`.

begin;

alter table public.recipes drop constraint if exists recipes_category_check;
alter table public.recipes add constraint recipes_category_check
  check (category in ('main', 'breakfast', 'dessert', 'drink', 'side'));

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

commit;
