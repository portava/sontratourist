-- Son Tra Tourist: trip tracking backend for Supabase.
-- Paste this whole file into Supabase > SQL Editor > New query > Run.
-- Everything is prefixed st_ so it never touches other tables in the project.

create table if not exists public.st_bookings (
  ref        text primary key check (ref ~ '^ST-[0-9]{6}-[A-Z0-9]{4}$'),
  created_at timestamptz not null default now(),
  type       text,
  trip_date  text,
  trip_time  text,
  guest_name text,
  email      text,
  whatsapp   text,
  lang       text,
  summary    text
);

create table if not exists public.st_trips (
  ref        text primary key references public.st_bookings(ref) on delete cascade,
  status     text not null default 'pending'
             check (status in ('pending','confirmed','driver','ontheway','pickedup','done','cancelled')),
  pickup     text,
  driver     text,
  phone      text,
  vehicle    text,
  note       text,
  updated_at timestamptz not null default now()
);

-- Row level security on, and no policies: the public key cannot read or write these tables directly.
alter table public.st_bookings enable row level security;
alter table public.st_trips    enable row level security;
revoke all on public.st_bookings, public.st_trips from anon, authenticated;

create or replace function public.st_touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists st_trips_touch on public.st_trips;
create trigger st_trips_touch before update on public.st_trips for each row execute function public.st_touch();

-- 1) The website calls this when a guest submits a booking. It stores it and starts the trip as "pending".
create or replace function public.st_create_booking(
  p_ref text, p_type text, p_date text, p_time text, p_name text,
  p_email text, p_wa text, p_lang text, p_summary text
) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if p_ref is null or p_ref !~ '^ST-[0-9]{6}-[A-Z0-9]{4}$' then return false; end if;
  insert into st_bookings(ref, type, trip_date, trip_time, guest_name, email, whatsapp, lang, summary)
  values (p_ref, left(p_type,20), left(p_date,40), left(p_time,20), left(p_name,120),
          left(p_email,200), left(p_wa,40), left(p_lang,5), left(p_summary,4000))
  on conflict (ref) do nothing;
  insert into st_trips(ref) values (p_ref) on conflict (ref) do nothing;
  return true;
end $$;

-- 2) The guest's assistant calls this with a booking reference. It returns only the safe trip fields,
--    never the guest's name, email or phone.
create or replace function public.st_trip_status(p_ref text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('status', t.status, 'pickup', t.pickup, 'driver', t.driver,
                           'phone', t.phone, 'vehicle', t.vehicle, 'note', t.note, 'updated', t.updated_at)
  from st_trips t where t.ref = upper(trim(p_ref));
$$;

revoke all on function public.st_create_booking(text,text,text,text,text,text,text,text,text) from public;
revoke all on function public.st_trip_status(text) from public;
grant execute on function public.st_create_booking(text,text,text,text,text,text,text,text,text) to anon;
grant execute on function public.st_trip_status(text) to anon;

-- Host view: open Table Editor > st_trips and change "status", "pickup", "driver", "phone", "vehicle".
-- To read the guest's contact details, open st_bookings (you are signed in as the project owner).
