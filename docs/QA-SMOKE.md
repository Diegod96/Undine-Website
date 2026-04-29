# Browser smoke tests (Undine site)

Use this checklist on **Netlify deploy previews** or `npm run preview` after `npm run build`.

In Cursor, the **Browse** plugin (Browser MCP / Browserbase when configured) exposes tools such as `browser_navigate`, `browser_snapshot`, and `browser_screenshot`. Typical flow: start preview (`npm run preview`), open `http://localhost:4321`, snapshot the home page and one interior route, then repeat on a deploy preview URL after push.

If the Browse CLI errors when opening local URLs, use a normal browser tab against the preview URL shown in the terminal (ports may shift, e.g. `4322`) or rely on Netlify previews.

## Post-migration spot checks

After a content import ([`docs/CONTENT-MIGRATION.md`](./CONTENT-MIGRATION.md)):

- [ ] Homepage hero images load (including `/legacy-media/` paths if rehosted).
- [ ] `/contact` matches expected contact copy.
- [ ] `/membership/boathouse-rules` (sample policy page) has no broken images.
- [ ] `/racing/high-performance-team` shows roster content; `/membership/roster` redirects on Netlify.

## Core

- [ ] `/` — hero, river callout, DEI block, contact/footer
- [ ] Mobile menu — open, close, focus returns sensibly; links work
- [ ] Footer — external links open (Fairmount Park, Regatta Central, streamflow, etc.)

## Sample internal routes (adjust if IA changes)

- [ ] `/about/general`
- [ ] `/safety/videos`
- [ ] `/membership/becoming-a-member`
- [ ] `/racing`
- [ ] `/contact`
- [ ] `/store` or equivalent

## Redirects

- [ ] A known legacy WordPress URL (from `public/_redirects`) hits the new path with 301

## Membership directory

- [ ] “Membership Directory” still points at the **external** WordPress members-only URL (or your chosen private system)

## Embedded / media

- [ ] YouTube embed (if on homepage) loads in privacy mode or as expected
- [ ] USGS / river links open correct resources

Record preview URL, date, and pass/fail in the PR or release notes.
