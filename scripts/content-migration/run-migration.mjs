#!/usr/bin/env node
/**
 * Fetch published WordPress pages via REST API and replace Astro Markdown bodies
 * under src/content/pages. Downloads undine.com/wp-content/uploads assets into
 * public/legacy-media/uploads and rewrites URLs in Markdown and src/pages/index.astro.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..', '..');
const PAGES_DIR = path.join(ROOT, 'src/content/pages');
const INDEX_ASTRO = path.join(ROOT, 'src/pages/index.astro');
const MANIFEST_PATH = path.join(__dirname, 'manifest.json');

/** @param {string} url */
function normalizeWpUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url);
    u.hash = '';
    let p = u.pathname.replace(/\/+$/, '');
    u.pathname = p || '/';
    // Compare without trailing slash for paths (except origin-only)
    const out = `${u.protocol}//${u.host}${u.pathname === '/' ? '' : u.pathname.replace(/\/$/, '')}`;
    return out.toLowerCase();
  } catch {
    return String(url)
      .replace(/\/$/, '')
      .toLowerCase();
  }
}

async function fetchAllWpPages() {
  const all = [];
  for (let page = 1; page < 20; page++) {
    const res = await fetch(`https://undine.com/wp-json/wp/v2/pages?per_page=100&page=${page}`);
    if (!res.ok) break;
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
  }
  return all;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function decodeEntities(text) {
  return text
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8217;/g, "'")
    .replace(/&#038;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/<[^>]+>/g, '');
}

function cleanExcerpt(html) {
  const t = decodeEntities(stripTags(html)).replace(/\s+/g, ' ').trim();
  if (!t) return '';
  return t.length > 220 ? `${t.slice(0, 217)}…` : t;
}

function htmlToMarkdown(html) {
  const $ = cheerio.load(`<div id="mw-root">${html}</div>`, { decodeEntities: false });
  $('#mw-root script, #mw-root style').remove();
  const inner = $('#mw-root').html() || '';
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
  });
  let md = td.turndown(inner);
  md = md.replace(/\n{3,}/g, '\n\n').trim();
  md = md.replace(/https?:\/\/test\.undine\.com/gi, 'https://undine.com');
  return md;
}

/**
 * @param {object[]} wpPages
 * @param {string} legacyUrl
 * @param {string} relPath posix-style e.g. racing/high-performance-team.md
 */
function resolveWpPage(wpPages, legacyUrl, relPath) {
  const byLink = new Map(wpPages.map((p) => [normalizeWpUrl(p.link), p]));
  const key = normalizeWpUrl(legacyUrl);
  if (key && byLink.has(key)) return byLink.get(key);

  const posix = relPath.replace(/\\/g, '/');
  if (posix.endsWith('racing/high-performance-team.md')) {
    return wpPages.find((p) => p.slug === 'roster');
  }

  return null;
}

function legacyUrlFromWp(wp) {
  const raw = wp.link || '';
  return raw.replace(/\/$/, '') + '/';
}

function walkMarkdownFiles(dir, base = '') {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const fp = path.join(dir, name);
    const rel = base ? `${base}/${name}` : name;
    const st = fs.statSync(fp);
    if (st.isDirectory()) out.push(...walkMarkdownFiles(fp, rel));
    else if (name.endsWith('.md')) out.push({ fp, rel });
  }
  return out;
}

const UPLOAD_RE = /https:\/\/undine\.com\/wp-content\/uploads\/[^)\s"'<>]+/gi;

function stripQueryFromUrl(u) {
  try {
    const x = new URL(u);
    x.search = '';
    return x.toString();
  } catch {
    return u.split('?')[0];
  }
}

async function downloadAndRewriteText(text) {
  const found = text.match(UPLOAD_RE) || [];
  const uniq = [...new Set(found.map(stripQueryFromUrl))];
  let next = text;
  for (const abs of uniq) {
    if (!abs.includes('/wp-content/uploads/')) continue;
    const relFile = abs.replace(/^https:\/\/undine\.com\/wp-content\/uploads\//i, '');
    const diskPath = path.join(ROOT, 'public/legacy-media/uploads', relFile);
    fs.mkdirSync(path.dirname(diskPath), { recursive: true });
    if (!fs.existsSync(diskPath)) {
      await new Promise((r) => setTimeout(r, 40));
      const res = await fetch(abs);
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(diskPath, buf);
      }
    }
    const local = `/legacy-media/uploads/${relFile}`;
    const esc = abs.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    next = next.replace(new RegExp(esc, 'g'), local);
  }
  return next;
}

async function main() {
  const wpPages = await fetchAllWpPages();
  const manifest = {
    generatedAt: new Date().toISOString(),
    wpPageCount: wpPages.length,
    migrated: [],
    skipped: [],
  };

  const files = walkMarkdownFiles(PAGES_DIR);
  for (const { fp, rel } of files) {
    const raw = fs.readFileSync(fp, 'utf8');
    const parsed = matter(raw);
    if (!parsed.data.legacyUrl) {
      manifest.skipped.push({ file: rel, reason: 'no legacyUrl' });
      continue;
    }
    const wp = resolveWpPage(wpPages, parsed.data.legacyUrl, rel);
    if (!wp) {
      manifest.skipped.push({
        file: rel,
        legacyUrl: parsed.data.legacyUrl,
        reason: 'no WP match',
      });
      continue;
    }
    const title = decodeEntities(stripTags(wp.title.rendered || '')) || parsed.data.title;
    const excerptMd = cleanExcerpt(wp.excerpt?.rendered || '');
    let body = htmlToMarkdown(wp.content?.rendered || '');
    if (!body) body = '_No body content returned from WordPress._';
    body = await downloadAndRewriteText(body);

    const newData = {
      ...parsed.data,
      title,
      ...(excerptMd ? { description: excerptMd } : {}),
      legacyUrl: legacyUrlFromWp(wp),
    };
    const out = matter.stringify(body, newData);
    fs.writeFileSync(fp, out, 'utf8');
    manifest.migrated.push({
      file: rel,
      wpId: wp.id,
      slug: wp.slug,
      source: wp.link,
    });
  }

  const contactPath = path.join(PAGES_DIR, 'contact.md');
  if (!fs.existsSync(contactPath)) {
    const wp = wpPages.find((p) => p.slug === 'contact');
    if (wp) {
      const title = decodeEntities(stripTags(wp.title.rendered || 'Contact'));
      let body = htmlToMarkdown(wp.content?.rendered || '');
      body = await downloadAndRewriteText(body);
      const excerptMd = cleanExcerpt(wp.excerpt?.rendered || '');
      const out = matter.stringify(body, {
        title,
        ...(excerptMd ? { description: excerptMd } : {}),
        section: 'about',
        order: 99,
        legacyUrl: legacyUrlFromWp(wp),
      });
      fs.writeFileSync(contactPath, out, 'utf8');
      manifest.migrated.push({
        file: 'contact.md',
        wpId: wp.id,
        slug: wp.slug,
        source: wp.link,
      });
    }
  }

  if (fs.existsSync(INDEX_ASTRO)) {
    let idx = fs.readFileSync(INDEX_ASTRO, 'utf8');
    idx = await downloadAndRewriteText(idx);
    fs.writeFileSync(INDEX_ASTRO, idx, 'utf8');
    manifest.homepageHero = 'rewrote wp upload URLs in index.astro';
  }

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');

  console.log(
    `Migrated ${manifest.migrated.length} files; skipped ${manifest.skipped.length}`,
  );
  if (manifest.skipped.length) {
    console.log(JSON.stringify(manifest.skipped, null, 2));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
