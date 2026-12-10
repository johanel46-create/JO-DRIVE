-- ============================================================
-- JO'DRIVE — Schéma base de données Supabase
-- À coller dans Supabase > SQL Editor > Run
-- ============================================================

-- Extension UUID
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLE : profiles (clients et transporteurs)
-- ============================================================
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  role text not null check (role in ('client', 'transporteur', 'admin')) default 'client',
  nom text,
  prenom text,
  telephone text,
  whatsapp text,
  commune text,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- TABLE : vehicules (appartient à un transporteur)
-- ============================================================
create table if not exists vehicules (
  id uuid default uuid_generate_v4() primary key,
  transporteur_id uuid references profiles(id) on delete cascade,
  type text not null check (type in ('citadine','berline','suv','fourgonnette','fourgon_moyen','grand_fourgon','camion_benne')),
  marque text,
  modele text,
  annee int,
  immatriculation text,
  capacite_kg int,
  photo_url text,
  actif boolean default true,
  created_at timestamptz default now()
);

-- ============================================================
-- TABLE : transporteur_profils (infos métier du transporteur)
-- ============================================================
create table if not exists transporteur_profils (
  id uuid references profiles(id) on delete cascade primary key,
  zone_deplacement text,
  disponibilite text,
  services text[] default '{}',
  note_moyenne numeric(3,2) default 0,
  nb_courses int default 0,
  actif boolean default false,
  revenus_total numeric(10,2) default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- TABLE : demandes (demandes de transport des clients)
-- ============================================================
create table if not exists demandes (
  id uuid default uuid_generate_v4() primary key,
  client_id uuid references profiles(id) on delete set null,
  -- Localisation
  depart text not null,
  arrivee text not null,
  -- Type de besoin
  type_besoin text not null check (type_besoin in ('mobilite','livraison','course')),
  description text,
  -- Véhicule souhaité
  type_vehicule text,
  aide_chargement boolean default false,
  -- Planification
  date_souhaitee timestamptz,
  -- Statut
  statut text not null default 'en_attente' check (statut in ('en_attente','acceptee','en_cours','terminee','annulee')),
  -- Tarification
  prix_estime numeric(10,2),
  prix_final numeric(10,2),
  -- Transporteur assigné
  transporteur_id uuid references profiles(id) on delete set null,
  vehicule_id uuid references vehicules(id) on delete set null,
  -- Message
  message text,
  -- Timestamps
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  terminee_at timestamptz
);

-- ============================================================
-- TABLE : avis (notes après une course)
-- ============================================================
create table if not exists avis (
  id uuid default uuid_generate_v4() primary key,
  demande_id uuid references demandes(id) on delete cascade,
  auteur_id uuid references profiles(id) on delete set null,
  cible_id uuid references profiles(id) on delete cascade,
  note int not null check (note between 1 and 5),
  commentaire text,
  created_at timestamptz default now()
);

-- ============================================================
-- TABLE : inscriptions_transporteurs (formulaire landing page)
-- ============================================================
create table if not exists inscriptions_transporteurs (
  id uuid default uuid_generate_v4() primary key,
  nom text not null,
  telephone text not null,
  commune text,
  type_vehicule text,
  zone_deplacement text,
  disponibilite text,
  services text[],
  message text,
  statut text default 'nouveau' check (statut in ('nouveau','contacte','valide','refuse')),
  created_at timestamptz default now()
);

-- ============================================================
-- TABLE : demandes_landing (formulaire landing page clients)
-- ============================================================
create table if not exists demandes_landing (
  id uuid default uuid_generate_v4() primary key,
  nom text not null,
  telephone text not null,
  depart text,
  arrivee text,
  type_besoin text,
  description text,
  type_vehicule text,
  aide_chargement boolean default false,
  date_souhaitee text,
  message text,
  statut text default 'nouveau' check (statut in ('nouveau','traite','annule')),
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Profiles : chacun voit et modifie uniquement son profil
alter table profiles enable row level security;
create policy "Profil visible par son propriétaire" on profiles for select using (auth.uid() = id);
create policy "Profil modifiable par son propriétaire" on profiles for update using (auth.uid() = id);

-- Demandes : client voit ses demandes, transporteur voit les demandes qui lui sont assignées
alter table demandes enable row level security;
create policy "Client voit ses demandes" on demandes for select using (auth.uid() = client_id);
create policy "Transporteur voit ses missions" on demandes for select using (auth.uid() = transporteur_id);
create policy "Client crée une demande" on demandes for insert with check (auth.uid() = client_id);

-- Inscriptions landing : accessible en écriture publique
alter table inscriptions_transporteurs enable row level security;
create policy "Inscription publique transporteur" on inscriptions_transporteurs for insert with check (true);

alter table demandes_landing enable row level security;
create policy "Demande publique client" on demandes_landing for insert with check (true);

-- ============================================================
-- FONCTION : mise à jour automatique de updated_at
-- ============================================================
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at before update on profiles
  for each row execute function update_updated_at();

create trigger demandes_updated_at before update on demandes
  for each row execute function update_updated_at();

-- ============================================================
-- FONCTION : recalcul note moyenne transporteur après un avis
-- ============================================================
create or replace function recalcul_note_transporteur()
returns trigger as $$
begin
  update transporteur_profils
  set note_moyenne = (
    select round(avg(note)::numeric, 2)
    from avis
    where cible_id = new.cible_id
  ),
  nb_courses = (
    select count(*) from demandes
    where transporteur_id = new.cible_id and statut = 'terminee'
  )
  where id = new.cible_id;
  return new;
end;
$$ language plpgsql;

create trigger after_avis_insert after insert on avis
  for each row execute function recalcul_note_transporteur();
