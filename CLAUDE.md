# BreedIQ

Breeding-program software at breediq.ai. Static HTML + React 18 pages, serverless API in `api/`, Supabase for data and login, hosted on Vercel. The owner is a breeder, not a developer: explain things in plain language.

## Working here
- Edit `src/*.jsx`, `src/input.css` and `content/learn/*.md`. Never edit `*.bundle.js`, `styles.css`, `learn/*.html` or `sitemap.xml` by hand.
- `npm run compile` rebuilds them; commit the output. Vercel runs no build. Do not add a script named `build`.
- `npm test` must pass. CI also checks that compiled files match and that `npm audit` is clean.
- Bump `SHELL_VERSION` in `sw.js` when page HTML or bundles change, `ASSET_VERSION` when icons or bundles must refresh at once.
- In `vercel.json`, list specific `functions` before `api/**/*.js`, or the deploy fails.

## Rules that protect people
- **`main` is the live site.** Merge only when the owner says so for that change.
- Every API route uses the Supabase service role, which skips row-level security. Every query must filter by `user_id` (or `getEffectiveUserIds`).
- Deletions through the assistant need the in-app confirmation button. Keep that gate.
- Database changes go in `supabase/migrations/` and are applied only with the owner's approval. The `crm` schema belongs to another system: leave it alone.
- This repository is public. No secrets, customer names, user counts or business numbers in files or commit messages.
- Public copy describes only what the product does today. Label anything else "(planned)". No invented reviews, numbers or comparisons.
