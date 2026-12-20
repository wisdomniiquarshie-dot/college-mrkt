-- COLLEGE MRKT category expansion migration
-- Backward compatible: existing listings keep their current values.

alter table public.listings
  add column if not exists subcategory text,
  add column if not exists specifications jsonb not null default '{}'::jsonb;

do $$
begin
  if exists (
    select 1
    from pg_constraint
    where conrelid = 'public.listings'::regclass
      and conname = 'listings_category_check'
  ) then
    alter table public.listings drop constraint listings_category_check;
  end if;

  alter table public.listings add constraint listings_category_check
    check (category in (
      'Electronics', 'Fashion', 'Hostel Gear', 'Textbooks',
      'Textbooks and Academic Materials', 'Food and Drinks',
      'Beauty and Personal Care', 'Accessories', 'Furniture',
      'Services', 'Accommodation', 'Other'
    )) not valid;

  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.listings'::regclass
      and conname = 'listings_specifications_object_check'
  ) then
    alter table public.listings add constraint listings_specifications_object_check
      check (jsonb_typeof(specifications) = 'object') not valid;
  end if;
end;
$$;

create index if not exists listings_subcategory_idx
  on public.listings (category, subcategory);
create index if not exists listings_specifications_gin_idx
  on public.listings using gin (specifications);
