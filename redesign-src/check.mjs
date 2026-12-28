// Finds dead links, missing images and duplicate ids in ../redesign
import fs from 'node:fs'; import path from 'node:path';
import { siteUrl } from './data.mjs';
const out = path.join(import.meta.dirname, '../redesign'); let bad = 0, n = 0;
const files = fs.readdirSync(out, { recursive: true }).filter(f => f.endsWith('.html'));
for (const f of files) {
  const s = fs.readFileSync(path.join(out, f), 'utf8');
  for (const [, u] of s.matchAll(/(?:src|href|data-img)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|#)/.test(u)) continue; n++;
    const q = u.split(/[?#]/)[0], p = s.includes(`data-img="${u}"`) ? path.join(out, 'img', u + '.webp') : path.join(out, path.dirname(f), q);
    if (!fs.existsSync(p)) { bad++; console.log('MISSING', f, u); }
  }
  const ids = [...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) { bad++; console.log('DUP ID', f, dup); }
  if ((s.match(/<h1/g) || []).length !== 1) { bad++; console.log('H1', f); }
  const want = siteUrl + (f === 'index.html' ? '' : f.split(path.sep).join('/'));
  if (!s.includes(`<link rel="canonical" href="${want}">`)) { bad++; console.log('CANONICAL', f); }
  if (!fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8').includes(`<loc>${want}</loc>`)) { bad++; console.log('SITEMAP', f); }
  for (const [, j] of s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(j); } catch { bad++; console.log('JSON-LD', f); }
  // Bing counts an empty alt as a missing one, and cuts off long titles and descriptions
  const blank = [...s.matchAll(/<img [^>]*>/g)].filter(([t]) => !/ alt="[^"]+"/.test(t)).length; if (blank) { bad++; console.log('ALT', f, blank); }
  if (!s.includes('<meta http-equiv="content-language" content="en-IE">')) { bad++; console.log('LANGUAGE', f); }
  const title = s.match(/<title>(.*?)<\/title>/)[1], desc = s.match(/<meta name="description" content="(.*?)">/)[1];
  if (title.length > 70) { bad++; console.log('TITLE LENGTH', f, title.length); }
  if (desc.length > 160) { bad++; console.log('DESCRIPTION LENGTH', f, desc.length); }
  if (/undefined|\[object/.test(s)) { bad++; console.log('UNDEFINED', f); }
}
if (!fs.existsSync(path.join(out, 'img/share.jpg'))) { bad++; console.log('MISSING share.jpg'); }
globalThis.window = {}; await import(path.join(out, 'assets/catalogue.js'));
for (const e of window.CATALOGUE) { n++; if (!/^http/.test(e.u) && !fs.existsSync(path.join(out, e.u.split('?')[0]))) { bad++; console.log('SEARCH', e.u); } if (!fs.existsSync(path.join(out, 'img', e.i + '.webp'))) { bad++; console.log('SEARCH IMG', e.i); } }
console.log(`${files.length} pages, ${n} references checked, ${bad} problems`); process.exit(bad ? 1 : 0);
