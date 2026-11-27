-- Fairy Beauty — schéma initial
-- Fuseau du salon : Africa/Porto-Novo (UTC+1)

-- (pas d'extension nécessaire : l'exclusion porte uniquement sur un tstzrange)

-- ---------- Admins ----------
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create policy "admins lisent admins" on public.admins for select using (public.is_admin());

-- ---------- Prestations ----------
create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null,            -- visage, maquillage, ongles, corps, regard, epilation, foulard, formation
  name text not null,
  description text,
  duration_min int not null check (duration_min between 10 and 600),
  price_fcfa int check (price_fcfa >= 0),   -- null = prix communiqué au salon
  price_from boolean not null default false, -- true = « à partir de »
  bookable boolean not null default true,    -- false = sur demande (ex. formations)
  is_active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.services enable row level security;
create policy "public lit prestations actives" on public.services for select using (is_active or public.is_admin());
create policy "admin gère prestations" on public.services for all using (public.is_admin()) with check (public.is_admin());

-- ---------- Horaires ----------
create table public.opening_hours (
  weekday int primary key check (weekday between 0 and 6), -- 0 = dimanche
  is_open boolean not null default true,
  open_time time not null default '08:00',
  close_time time not null default '20:00',
  check (close_time > open_time)
);
alter table public.opening_hours enable row level security;
create policy "public lit horaires" on public.opening_hours for select using (true);
create policy "admin gère horaires" on public.opening_hours for all using (public.is_admin()) with check (public.is_admin());

insert into public.opening_hours (weekday) values (0),(1),(2),(3),(4),(5),(6);

-- ---------- Fermetures / indisponibilités ----------
create table public.closures (
  id uuid primary key default gen_random_uuid(),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
alter table public.closures enable row level security;
create policy "public lit fermetures" on public.closures for select using (true);
create policy "admin gère fermetures" on public.closures for all using (public.is_admin()) with check (public.is_admin());

-- ---------- Réservations ----------
create type public.booking_status as enum ('pending','confirmed','done','cancelled','no_show');

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null default upper(substr(md5(gen_random_uuid()::text), 1, 6)),
  service_id uuid not null references public.services(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  client_name text not null check (char_length(client_name) between 2 and 80),
  client_phone text not null check (client_phone ~ '^\+?[0-9 ]{8,16}$'),
  note text check (char_length(note) <= 500),
  status public.booking_status not null default 'pending',
  price_fcfa int,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  -- empêche deux rendez-vous actifs qui se chevauchent
  constraint no_overlap exclude using gist (
    tstzrange(starts_at, ends_at, '[)') with &&
  ) where (status in ('pending','confirmed'))
);
create index bookings_starts_at_idx on public.bookings (starts_at);
create index bookings_service_id_idx on public.bookings (service_id);
alter table public.bookings enable row level security;
-- aucune lecture/écriture publique directe : passage obligé par les fonctions ci-dessous
create policy "admin gère réservations" on public.bookings for all using (public.is_admin()) with check (public.is_admin());

-- Créneaux occupés d'une journée (sans donnée personnelle)
create or replace function public.busy_ranges(day_start timestamptz, day_end timestamptz)
returns table (starts_at timestamptz, ends_at timestamptz)
language sql stable security definer set search_path = public as $$
  select b.starts_at, b.ends_at from public.bookings b
   where b.status in ('pending','confirmed')
     and b.starts_at < day_end and b.ends_at > day_start
  union all
  select c.starts_at, c.ends_at from public.closures c
   where c.starts_at < day_end and c.ends_at > day_start;
$$;
grant execute on function public.busy_ranges(timestamptz, timestamptz) to anon, authenticated;

-- Création d'une réservation par une cliente (validation côté base)
create or replace function public.create_booking(
  p_service uuid, p_starts_at timestamptz, p_name text, p_phone text, p_note text default null
) returns table (ref text, starts_at timestamptz)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
declare
  s public.services;
  h public.opening_hours;
  local_start timestamp := p_starts_at at time zone 'Africa/Porto-Novo';
  v_end timestamptz;
begin
  select * into s from public.services where id = p_service and is_active and bookable;
  if not found then raise exception 'PRESTATION_INDISPONIBLE'; end if;

  if p_starts_at < now() + interval '1 hour' then raise exception 'CRENEAU_PASSE'; end if;
  if p_starts_at > now() + interval '60 days' then raise exception 'CRENEAU_TROP_LOIN'; end if;

  v_end := p_starts_at + make_interval(mins => s.duration_min);

  select * into h from public.opening_hours where weekday = extract(dow from local_start)::int;
  if not h.is_open
     or local_start::time < h.open_time
     or (v_end at time zone 'Africa/Porto-Novo')::time > h.close_time
     or (v_end at time zone 'Africa/Porto-Novo')::date <> local_start::date then
    raise exception 'HORS_HORAIRES';
  end if;

  if exists (select 1 from public.closures c where c.starts_at < v_end and c.ends_at > p_starts_at) then
    raise exception 'SALON_FERME';
  end if;

  -- anti-spam : 3 demandes en attente max par numéro
  if (select count(*) from public.bookings b
       where b.client_phone = regexp_replace(p_phone, '\s', '', 'g') and b.status = 'pending' and b.starts_at > now()) >= 3 then
    raise exception 'TROP_DE_DEMANDES';
  end if;

  begin
    return query
    insert into public.bookings (service_id, starts_at, ends_at, client_name, client_phone, note, price_fcfa)
    values (s.id, p_starts_at, v_end, trim(p_name), regexp_replace(p_phone, '\s', '', 'g'), nullif(trim(p_note), ''), s.price_fcfa)
    returning bookings.ref, bookings.starts_at;
  exception when exclusion_violation then
    raise exception 'CRENEAU_PRIS';
  end;
end;
$$;
grant execute on function public.create_booking(uuid, timestamptz, text, text, text) to anon, authenticated;

-- ---------- Prestations de départ (durées/prix à ajuster dans le dashboard) ----------
insert into public.services (slug, category, name, description, duration_min, sort, bookable) values
 ('nettoyage-peau','visage','Nettoyage de peau','Nettoyage en profondeur, gommage et masque adapté à votre peau.',60,10,true),
 ('soin-anti-taches','visage','Soin anti-taches','Soin ciblé pour unifier le teint.',75,11,true),
 ('maquillage-naturel','maquillage','Maquillage naturel','Teint frais, regard soigné, pour le quotidien ou un rendez-vous.',45,20,true),
 ('maquillage-soiree','maquillage','Maquillage soirée','Un make-up qui tient toute la nuit et qui photographie bien.',60,21,true),
 ('maquillage-mariage','maquillage','Maquillage mariée','Essai conseillé. Tenue longue durée pour la cérémonie et la fête.',120,22,true),
 ('manucure','ongles','Manucure','Soin des mains et pose de vernis classique ou semi-permanent.',45,30,true),
 ('faux-ongles','ongles','Pose de faux ongles','Pose complète avec la forme et la longueur de votre choix.',90,31,true),
 ('nail-art','ongles','Nail art','Décors sur mesure : french, motifs, strass.',60,32,true),
 ('pedicure','ongles','Pédicure complète','Soin des pieds, gommage, vernis.',60,33,true),
 ('gommage-corps','corps','Gommage corporel','Peau douce et lumineuse de la tête aux pieds.',60,40,true),
 ('massage-relaxant','corps','Massage relaxant','Une heure pour souffler.',60,41,true),
 ('extension-cils','regard','Extension de cils','Pose cil à cil pour un regard intense.',90,50,true),
 ('sourcils','regard','Restructuration sourcils','Épilation et teinture pour un regard net.',30,51,true),
 ('epilation-visage','epilation','Épilation visage','À la cire, en douceur.',20,60,true),
 ('epilation-jambes','epilation','Épilation jambes','À la cire, jambes complètes.',45,61,true),
 ('gele-mariage','foulard','Nouage gele mariage','Gele et foulards pour mariages, cérémonies et fêtes.',45,70,true),
 ('foulard-ceremonie','foulard','Nouage foulard cérémonie','Styles traditionnels ou modernes.',30,71,true),
 ('formation-maquillage','formation','Formation maquillage','Formation pratique et certifiante.',120,80,false),
 ('formation-ongles','formation','Formation manucure & ongles','Formation pratique et certifiante.',120,81,false),
 ('formation-nouage','formation','Formation nouage de foulard','Formation pratique et certifiante.',120,82,false);
