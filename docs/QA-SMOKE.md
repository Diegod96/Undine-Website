# Browser smoke tests (Undine site)

Use this checklist on **Netlify deploy previews** or `npm run preview` after `npm run build`.

In Cursor, the **Browse** plugin (Browser MCP / Browserbase when configured) exposes tools such as `browser_navigate`, `browser_snapshot`, and `browser_screenshot`. Typical flow: start preview (`npm run preview`), open `http://localhost:4321`, snapshot the home page and one interior route, then repeat on a deploy preview URL after push.

## Core

- [ ] `/` — hero, river callout, DEI block, contact/footer
- [ ] Mobile menu — open, close, focus returns sensibly; links work
- [ ] Footer — external links open (Fairmount Park, Regatta Central, streamflow, etc.)

## Sample internal routes (adjust if IA changes)

- [ ] `/about/general`
- [ ] `/safety/videos`
- [ ] `/membership/becoming-a-member`
- [ ] `/racing`
- [ ] `/store` or equivalent

## Redirects

- [ ] A known legacy WordPress URL (from `public/_redirects`) hits the new path with 301

## Membership directory

- [ ] “Membership Directory” still points at the **external** WordPress members-only URL (or your chosen private system)

## Embedded / media

- [ ] YouTube embed (if on homepage) loads in privacy mode or as expected
- [ ] USGS / river links open correct resources

Record preview URL, date, and pass/fail in the PR or release notes.
