# Content migration (WordPress → Astro)

## What was migrated

Public pages were pulled from the WordPress REST API (`/wp-json/wp/v2/pages`) and written into [`src/content/pages/`](/src/content/pages/) as Markdown with frontmatter compatible with [`src/content.config.ts`](/src/content.config.ts).

- **Manifest:** [`scripts/content-migration/manifest.json`](/scripts/content-migration/manifest.json) lists each file, WordPress source URL, and WP slug.
- **Scripts:**
  - [`scripts/content-migration/run-migration.mjs`](/scripts/content-migration/run-migration.mjs) — primary import (HTML → Markdown, frontmatter, initial asset rewrite).
  - [`scripts/content-migration/fix-http-uploads.mjs`](/scripts/content-migration/fix-http-uploads.mjs) — normalizes `http://` media URLs and downloads anything missed on the first pass.
- **Rehosted media:** files under [`public/legacy-media/uploads/`](/public/legacy-media/uploads/) (served as `/legacy-media/uploads/...`).

## Contact page

WordPress **`contact`** is migrated to [`src/content/pages/contact.md`](/src/content/pages/contact.md). The footer links to **`/contact`**. Legacy path **`/wordpress/contact`** is redirected in [`public/_redirects`](/public/_redirects).

## Special URL mapping

- **`/racing/high-performance-team`** — WordPress source is **`https://undine.com/membership/roster/`** (slug `roster`). Redirect: **`/membership/roster` → `/racing/high-performance-team`** in [`public/_redirects`](/public/_redirects).

## Not ported (by design or unavailable)

- **Member-only / gated** content (e.g. **`members-only`**) remains external in navigation; no static page is generated here.
- **Other published WP slugs** in the API (e.g. historical `racing-2008`, **`liesel-hud-assistant-coach`**, **`blog`**, **`events`**) are not part of the main static IA unless you add matching routes and navigation later.

## Re-running migration

```bash
npm run migrate:content
npm run migrate:fix-http-uploads
npm run check && npm run build
```

Review diffs before committing; do not commit secrets or private member data.
