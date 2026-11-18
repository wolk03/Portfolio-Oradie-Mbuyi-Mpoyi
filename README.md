# oradie-portfolio

Mon portfolio personnel : projets, stack, parcours et contact.

## Stack

- React 18 + TypeScript, Vite
- Tailwind CSS
- Supabase : messages du formulaire de contact, galerie (base + stockage des fichiers), connexion admin

## Lancer en local

```bash
npm install
npm run dev
```

Variables d'environnement (`.env`) :

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` | build de production dans `dist/` |
| `npm run typecheck` | vérification TypeScript |
| `npm run lint` | ESLint |

## Contenu

Les textes (projets, parcours, liens) sont centralisés dans `src/data/profile.ts`.

## Galerie

- `/galerie` : page publique (photos, vidéos, liens YouTube), filtrable par catégorie.
- `/admin` : publication, mise en brouillon et suppression. Page non indexée.

Mise en place, une seule fois :

1. Dans Supabase, **SQL Editor** : exécuter `supabase/migrations/20261118120000_create_gallery.sql`.
2. **Authentication → Users → Add user** : créer le compte avec l'email présent dans la table `admins`.
3. **Authentication → Sign In / Providers** : désactiver « Allow new users to sign up ».

Les photos sont redimensionnées à 2000 px avant l'envoi. Les vidéos sont limitées à 50 Mo ; au-delà, publier un lien YouTube.

Les routes `/galerie` et `/admin` ont besoin d'une redirection vers `index.html` côté hébergeur (`public/_redirects` pour Netlify, `vercel.json` pour Vercel).
