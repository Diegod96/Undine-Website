# Undine Barge Club website

Static site for [Undine Barge Club](https://undine.com/) — Astro, Markdown content, deployed on **Netlify**.

## Branches (Gitflow)

We use **feature branches** and Gitflow-style integration:

- **`main`** — production (merge from `release/*` or `hotfix/*` after QA).
- **`develop`** — integration; **target for `feature/*` pull requests** once the branch exists on the remote.
- **`feature/short-name`** — day-to-day work.

Full rules, release/hotfix flow, and Netlify notes: **[docs/GITFLOW.md](./docs/GITFLOW.md)**.

Contributor quick reference: **[CONTRIBUTING.md](./CONTRIBUTING.md)**.

### First-time setup on the remote

If `develop` does not exist yet on `origin`:

```sh
git checkout main
git pull
git checkout -b develop
git push -u origin develop
```

Consider setting the repo’s **default branch** to `develop` so new PRs target integration automatically.

## Development

```sh
npm install
npm run dev
```

Local site: `http://localhost:4321`

```sh
npm run build
npm run preview
```

## Project layout

| Path | Purpose |
|------|---------|
| `src/pages/` | Astro routes (`index.astro`, `[...slug].astro`, etc.) |
| `src/content/pages/` | Markdown pages (content collections) |
| `src/components/`, `src/layouts/` | UI |
| `src/styles/` | Global CSS |
| `public/` | Static assets, `_redirects`, `robots.txt` |
| `docs/` | Gitflow, QA checklists |

## Deploy

- **Build:** `npm run build` → output `dist/`
- **Netlify:** see `netlify.toml` (Node 22, security headers, cache for assets)

## QA

Smoke-test checklist (including Browser / Browserbase MCP): **[docs/QA-SMOKE.md](./docs/QA-SMOKE.md)**.

Launch readiness: **[docs/LAUNCH-CHECKLIST.md](./docs/LAUNCH-CHECKLIST.md)**.

WordPress → static content notes: **[docs/CONTENT-MIGRATION.md](./docs/CONTENT-MIGRATION.md)**.
