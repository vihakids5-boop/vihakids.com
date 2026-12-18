// Tells Bing (and the other IndexNow search engines) which pages changed, so
// they re-read them within minutes instead of waiting for the next sitemap
// crawl. Google does not use IndexNow.
//
// Run from the repo root after the pages are live:
//   node scripts/indexnow.mjs            pages whose sitemap date is within the last 2 days
//   node scripts/indexnow.mjs --days 7   ... within the last 7 days
//   node scripts/indexnow.mjs --all      every page in the sitemap
//   add --dry-run to list the pages without sending anything
//
// The key is the name of the <32 hex characters>.txt file in the repo root.
// That file is public on purpose: it is how the search engine checks that the
// request really comes from this site.

import { readFileSync, readdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'www.vihakids.com';
const args = process.argv.slice(2);
const all = args.includes('--all');
const dryRun = args.includes('--dry-run');
const daysArg = args.indexOf('--days');
const days = daysArg >= 0 ? Number(args[daysArg + 1]) : 2;
if (!Number.isFinite(days) || days < 0) throw new Error('indexnow: --days needs a number');

const keyFile = readdirSync(root).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('indexnow: no <key>.txt file in the repo root');
const key = keyFile.replace(/\.txt$/, '');
if (readFileSync(path.join(root, keyFile), 'utf8').trim() !== key) throw new Error('indexnow: key file content does not match its name');

const xml = readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const cutoff = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
const urlList = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map((m) => ({ loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1], lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] }))
  .filter((u) => u.loc && u.loc.startsWith(`https://${HOST}/`))
  .filter((u) => all || (u.lastmod && u.lastmod >= cutoff))
  .map((u) => u.loc);

if (urlList.length === 0) {
  console.log(`indexnow: no pages changed since ${cutoff}, nothing to send`);
  process.exit(0);
}
if (dryRun) {
  console.log(`indexnow: would send ${urlList.length} page(s):\n  ${urlList.join('\n  ')}`);
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
});
// 200 = accepted, 202 = accepted, key check still pending.
if (res.status !== 200 && res.status !== 202) {
  console.error(`indexnow: rejected with HTTP ${res.status} ${await res.text()}`);
  process.exit(1);
}
console.log(`indexnow: sent ${urlList.length} page(s), HTTP ${res.status}`);
