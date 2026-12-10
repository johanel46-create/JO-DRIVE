# JO'DRIVE — Base de données

## Structure

| Table | Description |
|---|---|
| `profiles` | Comptes utilisateurs (clients + transporteurs) |
| `vehicules` | Véhicules des transporteurs |
| `transporteur_profils` | Infos métier des transporteurs (note, zone, etc.) |
| `demandes` | Demandes de transport (app complète) |
| `avis` | Notes et commentaires après une course |
| `inscriptions_transporteurs` | Formulaire landing page — transporteurs |
| `demandes_landing` | Formulaire landing page — clients |

## Installer la base de données

1. Créer un compte sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet "jodrive"
3. Aller dans **SQL Editor**
4. Coller le contenu de `schema.sql`
5. Cliquer **Run**

## Connecter à l'app

1. Copier `/web/.env.example` en `/web/.env.local`
2. Remplir `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (disponibles dans Supabase > Settings > API)
3. Sur Vercel : ajouter ces 2 variables dans Settings > Environment Variables

## API Routes disponibles

| Méthode | Route | Description |
|---|---|---|
| POST | `/api/demandes` | Enregistre une demande client |
| GET | `/api/demandes` | Liste les demandes (admin) |
| POST | `/api/transporteurs` | Enregistre une inscription transporteur |
| GET | `/api/transporteurs` | Liste les inscriptions (admin) |

## Prochaines étapes (avec financement)

- [ ] Authentification (Supabase Auth)
- [ ] Dashboard client (voir ses demandes)
- [ ] Dashboard transporteur (voir les missions disponibles)
- [ ] Géolocalisation (Google Maps API)
- [ ] Paiement (Stripe)
- [ ] App mobile (React Native)
- [ ] Notifications push
