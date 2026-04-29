# Launch checklist (Undine static site)

Use before pointing **production DNS** to Netlify or switching the primary domain.

## Pre-flight

- [ ] `npm run build` passes locally; `npm run preview` smoke-tested.
- [ ] Netlify **production branch** is `main` (or your chosen branch); **deploy previews** enabled for PRs.
- [ ] Environment: **Node 22** matches `netlify.toml` / `package.json` engines.
- [ ] `public/_redirects` reviewed for WordPress paths you still need (no redirect loops with the live domain).

## DNS & TLS

- [ ] Custom domain attached in Netlify; **HTTPS** certificate issued.
- [ ] Apex + `www` (if used) both correct; no mixed old/new origins without redirects.

## SEO & discovery

- [ ] `astro.config.mjs` `site` is `https://undine.com` (or final production URL).
- [ ] `public/robots.txt` **Sitemap** URL matches deployed `sitemap-index.xml`.
- [ ] Spot-check titles and meta descriptions on high-traffic pages.

## Content & policy

- [ ] River / safety thresholds and links match current club policy.
- [ ] Member-only flows (e.g. directory) still point at the correct **external** system.
- [ ] Legal pages (waiver, bylaws) are current PDFs or text approved by the board.

## QA

- [ ] Complete [QA-SMOKE.md](./QA-SMOKE.md) on a **deploy preview** (including Browse / Browserbase MCP if you use it for automation).

## Rollback

- [ ] Note previous production deploy ID or prior host; know how to **rollback** the Netlify production deploy or revert DNS.

## Post-launch (24–48h)

- [ ] Watch Netlify logs and 404 reports; add redirects for surprises.
- [ ] Confirm USGS / external embeds still load.
