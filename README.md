# ggwebservice

Site marketing francophone pour vendre des services de visibilité Google aux petites entreprises.

## Prérequis

- Node.js (LTS recommandé)
- npm

## Installation

```bash
npm ci
```

Utilisez `npm ci` pour respecter exactement `package-lock.json`.

Copiez les variables d’environnement :

```bash
cp .env.example .env
```

Renseignez les valeurs réelles dans `.env` (jamais de secrets dans des variables `VITE_` — elles sont exposées au navigateur).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Contrôle de types + build de production |
| `npm run preview` | Prévisualiser le build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc -b --noEmit`) |
| `npm run check:contrast` | Contraste WCAG 2.2 des paires de couleurs du design system |
| `npm run format` | Prettier |

## Politique de pin axios (sécurité)

`axios@1.14.1` et `axios@0.30.4` ont été publiés depuis un compte mainteneur compromis et injectaient une dépendance malveillante `plain-crypto-js` (script `postinstall`).

Ce projet :

- dépend de **`axios@1.14.0` exact** (pas de `^` / `~`)
- force la même version via `"overrides": { "axios": "1.14.0" }`
- utilise `.npmrc` avec `save-exact=true`
- installe axios avec `--ignore-scripts`

Ne pas lancer `npm audit fix --force`, ni installer `axios@latest` / `next`, ni élargir la plage de versions sans revue explicite.

## Structure

```text
src/
  main.tsx                 # polices + RouterProvider
  index.css                # Tailwind v4 + @theme
  app/router.tsx           # createBrowserRouter
  app/Layout.tsx           # skip link, nav, outlet, footer
  design-system/tokens.css # tokens (@theme + motion)
  design-system/decor      # primitives décoratives
  design-system/icons      # inline SVG icons (no icon font)
  design-system/components # composants UI réutilisables
  pages/                   # pages marketing
  content/                 # copy draft (TODO owner)
  services/                # appels API typés (axios)
  config/site.ts           # identité + contact + skills/stats
  config/pricing.ts        # plans (placeholders)
  lib/http.ts              # instance axios typée
docs/
  DESIGN_SYSTEM.md         # source de vérité visuelle
  stitch/                  # références visuelles (ne pas copier)
```

## Test manuel — formulaires (newsletter / contact)

Sans `VITE_API_URL` (pas d’API réelle branchée pour l’instant) :

1. `npm run dev` → newsletter (accueil) ou formulaire contact : succès simulé après ~600 ms.
2. `npm run build && npm run preview` → la même soumission doit afficher « L'envoi n'est pas disponible pour le moment » (jamais de faux succès en production).
