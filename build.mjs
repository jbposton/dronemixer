// Builds the single self-contained page from src/isobar.src.html.
// - Inlines files referenced as "assets/…" as data URIs (no external requests at runtime).
// - Replaces /*FONTS*/ with @font-face rules for any .woff2 files in src/fonts/.
// Writes isobar.html and site/index.html.
// Usage: node build.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
const dataUri = file => `data:${MIME[extname(file)]};base64,${readFileSync(file).toString('base64')}`;

let html = readFileSync(join(src, 'isobar.src.html'), 'utf8');

html = html.replace(/assets\/[\w.-]+\.(svg|png)/g, ref => {
  const file = join(src, ref);
  if (!existsSync(file)) throw new Error(`Missing asset: ${ref}`);
  return dataUri(file);
});

// Font files are named <family-slug>-<weight>.woff2 (static), or
// <family-slug>-<min>_<max>.woff2 for a variable font, e.g. stack-sans-text-300_500.woff2
const fontsDir = join(src, 'fonts');
const faces = existsSync(fontsDir) ? readdirSync(fontsDir).filter(f => f.endsWith('.woff2')).map(f => {
  const m = f.match(/^(.*)-(\d{3})(?:_(\d{3}))?\.woff2$/);
  if (!m) return '';
  const family = m[1].split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  const weight = m[3] ? `${m[2]} ${m[3]}` : m[2];
  return `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;font-display:swap;src:url(${dataUri(join(fontsDir, f))}) format("woff2")}`;
}).filter(Boolean).join('\n') : '';
html = html.replace('/*FONTS*/', faces);

for (const out of ['isobar.html', 'site/index.html']) writeFileSync(join(root, out), html);
console.log(`Built isobar.html and site/index.html (${(html.length / 1024).toFixed(0)} KB, ${faces ? faces.split('\n').length : 0} font faces)`);
