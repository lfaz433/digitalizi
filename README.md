# Digitalizi

Site marketing + tunnel de vente pour Digitalizi, agence de croissance digitale.

**Live :** https://digitalizi.vercel.app
**Repo :** https://github.com/lfaz433/digitalizi

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (base-ui)
- [Framer Motion](https://www.framer.com/motion/) pour les animations
- Hébergé sur [Vercel](https://vercel.com), connecté au repo GitHub (déploiement auto sur push vers `main`)

## Fonctionnalités du site

### 1. Page d'accueil (tunnel de vente)

Tout vit dans [src/app/page.tsx](src/app/page.tsx), assemblé à partir des sections dans [src/components/site](src/components/site) :

| Section | Fichier | Rôle |
|---|---|---|
| Header | `header.tsx` | Navigation sticky, CTA "Réserver un appel" (desktop + menu mobile) |
| Hero | `hero.tsx` | Titre/sous-titre principal, CTA, mockup vidéo, stats |
| Problème | `problem.tsx` | 5 pain points (pas de site, réseaux inactifs, etc.) |
| Solution | `solution.tsx` | 4 piliers de services (Branding, Content, Web, Ads), chacun avec un bouton **"Démarrer"** qui ouvre le formulaire de qualification |
| Portfolio | `portfolio.tsx` | Onglets Sites / Pubs / Graphisme / Résultats |
| Process | `process.tsx` | Les 6 étapes de la méthode (Audit → Optimisation) |
| Témoignages | `testimonials.tsx` | Avis clients avec résultats chiffrés |
| Pricing | `pricing.tsx` | 3 packages (Starter / Growth / Premium) |
| FAQ | `faq.tsx` | Accordéon de questions fréquentes |
| CTA final | `final-cta.tsx` | Dernier appel à l'action avant le footer |
| Footer | `footer.tsx` | Liens + contact |

Tous les boutons "Réserver un appel" pointent vers le lien Calendly configuré dans [src/lib/constants.ts](src/lib/constants.ts).

### 2. Formulaire de qualification par service

Composant : [src/components/site/qualification-dialog.tsx](src/components/site/qualification-dialog.tsx)
Données/questions : [src/lib/qualification-data.ts](src/lib/qualification-data.ts)

Chaque carte de la section Solution ouvre une modale multi-étapes **spécifique au service choisi** :

- **Branding** : logo existant ? couleurs/style préféré ? concurrents ?
- **Content Creation** : photos/vidéos disponibles ? fréquence de publication ?
- **Web Development** : nom de domaine ? nombre de produits/services ? photos prêtes ?
- **Media Buying** : objectif principal ? expérience publicitaire ? audience cible ?

Puis, pour **tous** les services :

1. **Coordonnées** — nom, téléphone, email (validés avant de continuer)
2. **Budget** — Moins de 10 000 DA / 10 000–100 000 DA / Plus de 100 000 DA

**Logique de filtrage** :
- Budget < 10 000 DA → écran de refus poli (le prospect peut revenir plus tard)
- Budget ≥ 10 000 DA → écran d'acceptation avec lien Calendly **pré-rempli** (nom, email, téléphone en paramètre `a1`)

Chaque soumission (acceptée ou refusée) est envoyée à `POST /api/leads` et enregistrée.

> Pour que le téléphone apparaisse dans les détails du rendez-vous Calendly, l'événement Calendly doit avoir une question personnalisée configurée en première position (sinon le paramètre `a1` est ignoré silencieusement par Calendly).

### 3. Admin Dashboard — "Digitalizi OS"

Accessible sur `/admin`, protégé par mot de passe.

- [src/app/admin/login/page.tsx](src/app/admin/login/page.tsx) — écran de connexion
- [src/app/admin/page.tsx](src/app/admin/page.tsx) — dashboard : cartes statistiques (total, acceptés, refusés, taux de conversion) + table des leads avec recherche et filtres (Tous/Acceptés/Refusés)
- Clic sur une ligne → détail complet du lead (coordonnées, réponses au questionnaire, budget, statut)
- [src/components/admin/logout-button.tsx](src/components/admin/logout-button.tsx) — déconnexion

**Protection** : [src/proxy.ts](src/proxy.ts) intercepte toutes les requêtes vers `/admin/*` et vérifie un cookie de session signé (HMAC) créé par `/api/admin/login`. Sans session valide → redirection vers `/admin/login`.

### 4. Stockage des leads

[src/lib/lead-store.ts](src/lib/lead-store.ts) écrit actuellement dans un fichier JSON local (`data/leads.json`, ignoré par git).

⚠️ **Limite connue** : sur Vercel, le système de fichiers est éphémère — les leads enregistrés en production **ne persistent pas** de façon fiable entre déploiements ou instances serverless. C'est suffisant pour du développement local, mais **avant d'utiliser le dashboard en prod avec de vrais clients**, il faut remplacer ce store par une vraie base de données (ex. Postgres via Neon sur le Vercel Marketplace, ou Upstash Redis). Seul `lead-store.ts` serait à modifier — le reste de l'app (API, dashboard) n'a pas besoin de changer.

## Variables d'environnement

| Variable | Rôle |
|---|---|
| `ADMIN_PASSWORD` | Mot de passe pour se connecter à `/admin` |
| `ADMIN_SESSION_SECRET` | Secret utilisé pour signer le cookie de session admin |

En local : voir `.env.local` (non versionné). En production : configurées sur Vercel (`vercel env ls` pour vérifier, `vercel env add` pour en ajouter/changer).

## Développement local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Le dashboard admin est sur [http://localhost:3000/admin](http://localhost:3000/admin).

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
