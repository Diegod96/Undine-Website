#!/usr/bin/env node
/** Rewrite http://undine.com/wp-content/uploads to local /legacy-media/uploads and download files. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..', '..');
const UPLOAD_RE = /http:\/\/undine\.com\/wp-content\/uploads\/[^)\s"'<>]+/gi;

function walkFiles(dir, ext = '.md') {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const fp = path.join(dir, name);
    const st = fs.statSync(fp);
    if (st.isDirectory()) out.push(...walkFiles(fp, ext));
    else if (fp.endsWith(ext)) out.push(fp);
  }
  return out;
}

async function downloadAndRewriteText(text) {
  const found = text.match(UPLOAD_RE) || [];
  const uniq = [...new Set(found.map((u) => u.split('?')[0]))];
  let next = text;
  for (const absHttp of uniq) {
    const absHttps = absHttp.replace(/^http:\/\//i, 'https://');
    const relFile = absHttps.replace(/^https:\/\/undine\.com\/wp-content\/uploads\//i, '');
    const diskPath = path.join(ROOT, 'public/legacy-media/uploads', relFile);
    fs.mkdirSync(path.dirname(diskPath), { recursive: true });
    if (!fs.existsSync(diskPath)) {
      await new Promise((r) => setTimeout(r, 40));
      const res = await fetch(absHttps);
      if (res.ok) {
        fs.writeFileSync(diskPath, Buffer.from(await res.arrayBuffer()));
      }
    }
    const local = `/legacy-media/uploads/${relFile}`;
    next = next.replace(new RegExp(absHttp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), local);
  }
  return next;
}

async function main() {
  const mdFiles = walkFiles(path.join(ROOT, 'src/content/pages'), '.md');
  const files = [...mdFiles, path.join(ROOT, 'src/pages/index.astro')];
  for (const fp of files) {
    if (!fs.existsSync(fp)) continue;
    let t = fs.readFileSync(fp, 'utf8');
    if (!/http:\/\/undine\.com\/wp-content\/uploads\//i.test(t)) continue;
    t = await downloadAndRewriteText(t);
    fs.writeFileSync(fp, t, 'utf8');
    console.log('fixed uploads in', path.relative(ROOT, fp));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
