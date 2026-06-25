# Digitalizi

Site marketing + tunnel de vente + CRM interne ("Digitalizi OS") pour Digitalizi, agence de croissance digitale.

**Live :** https://digitalizi.vercel.app
**Repo :** https://github.com/lfaz433/digitalizi

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Server Actions)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (base-ui)
- [Framer Motion](https://www.framer.com/motion/) pour les animations
- [Supabase Postgres](https://supabase.com) + [Drizzle ORM](https://orm.drizzle.team) pour les données
- Hébergé sur [Vercel](https://vercel.com), connecté au repo GitHub (déploiement auto sur push vers `main`)

## Fonctionnalités du site public

### 1. Page d'accueil (tunnel de vente)

Tout vit dans [src/app/page.tsx](src/app/page.tsx), assemblé à partir des sections dans [src/components/site](src/components/site). Les sections **Solution**, **Portfolio** et **Pricing** sont alimentées dynamiquement depuis la base de données ([src/lib/content-store.ts](src/lib/content-store.ts)) — leur contenu se modifie depuis `/admin/settings`, pas dans le code.

| Section | Fichier | Rôle |
|---|---|---|
| Header | `header.tsx` | Navigation sticky, CTA "Réserver un appel" |
| Hero | `hero.tsx` | Titre/sous-titre principal, CTA, mockup vidéo, stats |
| Problème | `problem.tsx` | 5 pain points |
| Solution | `solution.tsx` | Services (depuis la DB), chacun avec un bouton **"Démarrer"** qui ouvre le formulaire de qualification |
| Portfolio | `portfolio.tsx` | Onglets Sites / Pubs / Graphisme / Résultats (depuis la DB) |
| Process | `process.tsx` | Les 6 étapes de la méthode |
| Témoignages | `testimonials.tsx` | Avis clients |
| Pricing | `pricing.tsx` | Packages (depuis la DB) |
| FAQ | `faq.tsx` | Accordéon |
| CTA final | `final-cta.tsx` | Dernier appel à l'action |
| Footer | `footer.tsx` | Liens + contact |

Tous les boutons "Réserver un appel" pointent vers le lien Calendly configuré dans [src/lib/constants.ts](src/lib/constants.ts).

### 2. Formulaire de qualification par service

Composant : [src/components/site/qualification-dialog.tsx](src/components/site/qualification-dialog.tsx)
Questions par service : [src/lib/qualification-data.ts](src/lib/qualification-data.ts) (clé = `slug` du service en DB ; un service sans questions définies retombe sur coordonnées + budget uniquement)

Chaque carte de la section Solution ouvre une modale multi-étapes spécifique au service, puis pour tous les services :

1. **Coordonnées** — nom, téléphone, email (validés avant de continuer)
2. **Budget** — Moins de 10 000 DA / 10 000–100 000 DA / Plus de 100 000 DA

**Logique de filtrage** :
- Budget < 10 000 DA → écran de refus poli
- Budget ≥ 10 000 DA → écran d'acceptation avec lien Calendly **pré-rempli** (nom, email, téléphone en paramètre `a1`)

Chaque soumission est enregistrée en base via `POST /api/leads` et apparaît immédiatement dans le CRM.

> Pour que le téléphone apparaisse dans les détails du rendez-vous Calendly, l'événement Calendly doit avoir une question personnalisée configurée en première position (sinon `a1` est ignoré silencieusement par Calendly).

## Digitalizi OS — le CRM admin

Accessible sur `/admin`, protégé par authentification email + mot de passe (table `admin_users`, mots de passe hashés en bcrypt).

### Leads (`/admin`)

- Statistiques : total, qualifiés (budget OK), gagnés, perdus, taux de qualification
- Table avec recherche + filtre (Tous / Qualifiés / Refusés)
- Chaque lead a un **statut CRM** modifiable directement dans la liste : Nouveau → Contacté → Qualifié → Gagné / Perdu
- Clic sur une ligne → détail complet (coordonnées, réponses au questionnaire, **notes internes** éditables)

Code : [src/components/admin/leads-table.tsx](src/components/admin/leads-table.tsx), actions dans [src/lib/actions/leads.ts](src/lib/actions/leads.ts)

### Paramètres (`/admin/settings`)

Quatre onglets pour piloter le contenu du site sans toucher au code :

| Onglet | Gère | Composant |
|---|---|---|
| Services | Les piliers de la section "Solution" (titre, icône, liste de points, visibilité) | `services-editor.tsx` |
| Réalisations | Le contenu des 4 onglets "Nos réalisations" | `portfolio-editor.tsx` |
| Packages | Les offres de "Des packages clairs, sans surprise" | `pricing-editor.tsx` |
| Mon compte | Nom / email / mot de passe de l'admin connecté | `account-form.tsx` |

Toutes les mutations passent par des **Server Actions** ([src/lib/actions/content.ts](src/lib/actions/content.ts), `account.ts`), protégées par `requireAdmin()` ([src/lib/current-admin.ts](src/lib/current-admin.ts)).

### Authentification

- [src/app/admin/login/page.tsx](src/app/admin/login/page.tsx) — connexion email + mot de passe
- [src/app/api/admin/login/route.ts](src/app/api/admin/login/route.ts) — vérifie contre `admin_users`, pose un cookie de session signé (HMAC, `SUPABASE_JWT_SECRET`)
- [src/proxy.ts](src/proxy.ts) — protège tout `/admin/*` (sauf `/admin/login`) ; sans session valide → redirection login
- [src/components/admin/user-menu.tsx](src/components/admin/user-menu.tsx) — menu utilisateur (nom/email, lien "Mon compte", déconnexion) dans la barre du dashboard

**Compte admin initial** (créé par le script de seed) :
- Email : `admin@digitalizi.pro`
- Mot de passe : `Digitalizi2026!` — change-le depuis `/admin/settings` → Mon compte dès la première connexion.

## Base de données

Schéma Drizzle dans [src/db/schema.ts](src/db/schema.ts), 5 tables : `admin_users`, `leads`, `services`, `portfolio_items`, `pricing_plans`. Hébergées sur Supabase (provisionné via le Vercel Marketplace, connecté automatiquement au projet).

```bash
npm run db:generate   # génère une migration après modification du schéma
npm run db:migrate     # applique les migrations
npm run db:seed        # données de démo + premier compte admin (idempotent)
```

## Variables d'environnement

Toutes injectées automatiquement par l'intégration Supabase ↔ Vercel (visibles avec `vercel env ls`) : `POSTGRES_URL`, `POSTGRES_URL_NON_POOLING`, `SUPABASE_JWT_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, etc. En local, récupérables avec `vercel env pull .env.local`.

## Développement local

```bash
npm install
vercel env pull .env.local   # récupère les secrets Supabase/Vercel
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Le CRM admin est sur [http://localhost:3000/admin](http://localhost:3000/admin).

```bash
npm run lint        # ESLint
npx tsc --noEmit     # vérification des types
npm run build        # build de production
```

## Déploiement

Le projet est lié à Vercel et connecté au repo GitHub : tout push sur `main` déclenche un déploiement automatique. Déploiement manuel possible avec :

```bash
vercel deploy --prod
```
