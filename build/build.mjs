// Nexus production build (v46).
// Readable master copy: ../src   ->   shipped files: ../site (this is what gets published)
// JS: terser (compress + mangle LOCAL names only; globals, property names and strings untouched; comments + console.debug stripped)
// CSS: csso (no restructuring, just whitespace/comments/shorthand-safe minify)
// HTML: html-minifier-terser (whitespace + comments), script/style ?v= replaced by a content hash so phones fetch the new files.
// worker.js (server code), CNAME, images, media, and static assets: copied unchanged.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { minify as terser } from 'terser';
import { minify as csso } from 'csso';
import { minify as htmlMin } from 'html-minifier-terser';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, '../src');
const OUT = path.resolve(HERE, '../site');
const COPY_AS_IS = new Set(['worker.js', 'CNAME', '.nojekyll', 'robots.txt', 'sitemap.xml']);

function walk(dir, base = dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, base)); else if (e.isFile()) out.push(path.relative(base, p));
  }
  return out.sort();
}
const gz = b => zlib.gzipSync(b, { level: 9 }).length;
const hash = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 10);
const keepLicense = (node, c) => /@license|@preserve|copyright|licensed under/i.test(c.value);

const TERSER = (isLib) => ({
  ecma: 2020,
  module: false,
  toplevel: false,            // top-level names are globals other files / onclick="" use: never renamed
  keep_fnames: true,          // function names kept (safe for anything reading fn.name)
  keep_classnames: true,
  compress: { pure_funcs: ['console.debug'], passes: 1, toplevel: false, unsafe: false },
  mangle: { toplevel: false, properties: false, eval: false, keep_fnames: true, keep_classnames: true },
  format: { comments: isLib ? keepLicense : false, ascii_only: false },
});

if (fs.existsSync(OUT)) fs.rmSync(OUT, { recursive: true, force: true });
const files = walk(SRC);
const report = [];
const outBytes = {};
for (const rel of files) {
  const src = path.join(SRC, rel), dst = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  const raw = fs.readFileSync(src);
  let out = raw, how = 'copy';
  const base = path.basename(rel);
  if (COPY_AS_IS.has(rel) || rel.startsWith('dl/')) { how = 'copy'; }
  else if (rel.endsWith('.js')) {
    const r = await terser(raw.toString('utf8'), TERSER(rel.startsWith('lib/')));
    if (!r.code) throw new Error('terser produced nothing for ' + rel);
    out = Buffer.from(r.code, 'utf8'); how = 'terser';
  } else if (rel.endsWith('.css')) {
    out = Buffer.from(csso(raw.toString('utf8'), { restructure: false, comments: false }).css, 'utf8'); how = 'csso';
  } else if (rel.endsWith('.json')) {
    out = Buffer.from(JSON.stringify(JSON.parse(raw.toString('utf8'))), 'utf8'); how = 'json';
  }
  if (rel !== 'index.html') { fs.writeFileSync(dst, out); outBytes[rel] = out; }
  report.push({ rel, how, raw: raw.length, rawGz: gz(raw), out: out.length, outGz: gz(out) });
}
// Guarantee CNAME is preserved in deployed output on every build
const cnameSrc = path.join(SRC, 'CNAME');
if (fs.existsSync(cnameSrc)) {
  fs.copyFileSync(cnameSrc, path.join(OUT, 'CNAME'));
}
// index.html last: point every local script/style at a content hash of the shipped file.
{
  let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  html = html.replace(/(src|href)="([^"?#:]+\.(?:js|css))(?:\?v=[^"]*)?"/g, (m, attr, file) => {
    const b = outBytes[file];
    if (!b) return m;
    return `${attr}="${file}?v=${hash(b)}"`;
  });
  html = await htmlMin(html, { collapseWhitespace: true, conservativeCollapse: false, removeComments: true, minifyCSS: true, minifyJS: true, keepClosingSlash: false, removeAttributeQuotes: false });
  const raw = fs.readFileSync(path.join(SRC, 'index.html'));
  const out = Buffer.from(html, 'utf8');
  fs.writeFileSync(path.join(OUT, 'index.html'), out);
  const i = report.findIndex(r => r.rel === 'index.html');
  report[i] = { rel: 'index.html', how: 'html-minifier', raw: raw.length, rawGz: gz(raw), out: out.length, outGz: gz(out) };
}
const front = report.filter(r => r.how !== 'copy');
const sum = k => front.reduce((a, r) => a + r[k], 0);
const kb = n => (n / 1024).toFixed(1) + ' KB';
console.log('file'.padEnd(18), 'how'.padEnd(14), 'raw'.padStart(10), 'raw.gz'.padStart(10), 'min'.padStart(10), 'min.gz'.padStart(10));
for (const r of front) console.log(r.rel.padEnd(18), r.how.padEnd(14), kb(r.raw).padStart(10), kb(r.rawGz).padStart(10), kb(r.out).padStart(10), kb(r.outGz).padStart(10));
console.log('TOTAL front-end'.padEnd(33), kb(sum('raw')).padStart(10), kb(sum('rawGz')).padStart(10), kb(sum('out')).padStart(10), kb(sum('outGz')).padStart(10));
fs.writeFileSync(path.join(HERE, 'last-build-sizes.json'), JSON.stringify({ built_at: new Date().toISOString(), files: report, total: { raw: sum('raw'), rawGz: sum('rawGz'), min: sum('out'), minGz: sum('outGz') } }, null, 1));
