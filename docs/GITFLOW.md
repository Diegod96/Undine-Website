# Gitflow for Undine Website

This repo uses a **Gitflow-style** branching model so work stays reviewable, Netlify previews stay predictable, and `main` always matches production.

## Long-lived branches

| Branch | Purpose |
|--------|---------|
| `main` | **Production.** Only merge here from `release/*` or `hotfix/*` after launch QA. Should always deploy green on Netlify production. |
| `develop` | **Integration.** Default target for `feature/*` merges. Reflects the next release; may deploy to a staging/preview context if you configure one. |

Create `develop` once (if it does not exist yet):

```sh
git checkout main
git pull
git checkout -b develop
git push -u origin develop
```

Set the **default branch** on GitHub/GitLab to `develop` if you want all new PRs to target integration by default.

## Short-lived branches

| Pattern | When to use |
|---------|-------------|
| `feature/<short-description>` | New pages, design, content migration slices, redirects. Example: `feature/homepage-hero`. |
| `release/<version-or-date>` | Launch hardening: final copy, redirect audit, Browserbase smoke checklist, version tag prep. Example: `release/2026-04`. |
| `hotfix/<short-description>` | Emergency fix on production after launch. Branch from `main`, merge back to `main` **and** `develop`. |

Use lowercase, hyphens, and keep names short.

## Daily workflow (features)

1. Start from latest `develop`:

   ```sh
   git checkout develop
   git pull
   git checkout -b feature/your-change
   ```

2. Commit small, logical commits; run `npm run build` before pushing.

3. Open a PR **into `develop`** (not `main`, unless you intentionally use a simpler “main-only” model).

4. After review and CI/preview pass, merge to `develop`.

5. Delete the remote feature branch when merged.

## Release workflow (toward production)

1. When `develop` is ready for a production cut:

   ```sh
   git checkout develop
   git pull
   git checkout -b release/YYYY-MM   # or release/v1.0.0
   ```

2. On `release/*`: only fixes for launch (copy, redirects, smoke-test fixes). No new features.

3. Run the [QA smoke checklist](./QA-SMOKE.md) (including Browser MCP against preview URLs).

4. Merge `release/*` → `main`, tag if you use versions (`v1.0.0`), then merge `release/*` back into `develop` so hotfixes stay in sync.

5. Deploy production from `main` on Netlify (or your chosen production branch).

## Hotfix workflow (after launch)

1. Branch from `main`:

   ```sh
   git checkout main
   git pull
   git checkout -b hotfix/critical-fix
   ```

2. Fix, test, PR to `main`, deploy.

3. Merge the same commit (or cherry-pick) into `develop` so the fix is not lost.

## Netlify expectations

- **Production:** deploy from `main` (recommended).
- **Deploy previews:** enable for pull requests; optionally enable branch deploys for `develop` if you want a stable non-production URL.

Align branch protection so direct pushes to `main` are restricted and PRs require review.

## Conventions summary

- **Feature work:** `feature/*` → `develop`
- **Release:** `release/*` → `main` (+ back to `develop`)
- **Hotfix:** `hotfix/*` → `main` + `develop`
