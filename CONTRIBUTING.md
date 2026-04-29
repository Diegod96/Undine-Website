# Contributing

## Gitflow and branches

We use **Gitflow-style** branching. Read **[docs/GITFLOW.md](./docs/GITFLOW.md)** for:

- `main` (production) vs `develop` (integration)
- `feature/*`, `release/*`, and `hotfix/*` naming
- PR targets and Netlify branch expectations

**Quick start:** branch from `develop`, name it `feature/what-you-are-doing`, open a PR back to `develop`.

## Local setup

```sh
npm install
npm run dev
```

## Before you push

```sh
npm run build
```

Optionally run through **[docs/QA-SMOKE.md](./docs/QA-SMOKE.md)** on a preview build.
