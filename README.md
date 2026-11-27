# Fairy Beauty — v2

Site + réservation en ligne + espace salon pour Fairy Beauty (Hevié, Allansankomey).

**Stack :** Next.js 15 (App Router, TypeScript) · Supabase (Postgres, Auth, RLS) · GSAP + Lenis · déploiement Vercel.

## Ce qu'il y a dedans

- `/` : site vitrine (hero qui s'ouvre au scroll, prestations en défilement horizontal, galerie, formations, infos).
- `/reserver` : la cliente choisit une prestation, un jour puis un créneau libre, laisse son nom et son numéro → demande « à confirmer » + bouton pour envoyer le récap sur WhatsApp.
- `/admin` : espace salon (connexion obligatoire)
  - **Aujourd'hui** : demandes à confirmer, rendez-vous du jour, chiffres sur 7 jours
  - **Agenda** : vue semaine
  - **Réservations** : filtres à venir / passées / statut
  - **Prestations & prix** : nom, durée, prix, « à partir de », réservable en ligne, visible
  - **Horaires & fermetures** : semaine type + blocage de périodes (congés, prestation à domicile…)

Sans variables Supabase, l'appli tourne en **mode démo** (catalogue et réservations fictifs, rien n'est enregistré).

## Mise en service

1. Créer un projet Supabase (région Paris `eu-west-3`).
2. Lancer `supabase/migrations/0001_init.sql` dans l'éditeur SQL.
3. Copier `.env.example` en `.env.local` et renseigner l'URL et la clé publique (anon).
4. Créer le compte de Germyne : Supabase → Authentication → Users → *Add user* (e-mail + mot de passe), puis :
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'email-de-germyne@exemple.com';
   ```
5. `npm install` puis `npm run dev`.

## Règles de réservation (côté base, impossibles à contourner)

- Pas deux rendez-vous qui se chevauchent (contrainte d'exclusion Postgres).
- Uniquement pendant les horaires d'ouverture, hors périodes bloquées.
- Au moins 1 h à l'avance, au plus 60 jours.
- 3 demandes en attente maximum par numéro.
- Les clientes ne lisent jamais les réservations des autres : seuls les créneaux occupés (sans nom) sont exposés.

## À faire ensuite

- Prix réels et durées exactes dans **Prestations & prix**.
- Notification à Germyne à chaque nouvelle demande (e-mail ou WhatsApp Business API).
- Acompte Mobile Money (FedaPay / KkiaPay) si le salon le souhaite.
- Vrais avis clientes (Google) à afficher.
