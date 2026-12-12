// Fails the build if a tool in src/data/tools.ts has no page, or a page has no registry entry.
import { readFileSync, readdirSync } from 'node:fs';

const registry = readFileSync(new URL('../src/data/tools.ts', import.meta.url), 'utf8');
const slugs = [...registry.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const pages = readdirSync(new URL('../src/pages/tools/', import.meta.url))
  .filter((f) => f.endsWith('.astro') && f !== 'index.astro')
  .map((f) => f.replace(/\.astro$/, ''));

const missingPage = slugs.filter((s) => !pages.includes(s));
const missingEntry = pages.filter((p) => !slugs.includes(p));
const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);

if (missingPage.length || missingEntry.length || dupes.length) {
  if (missingPage.length) console.error('Registered but no page:', missingPage.join(', '));
  if (missingEntry.length) console.error('Page but not registered:', missingEntry.join(', '));
  if (dupes.length) console.error('Duplicate slugs:', dupes.join(', '));
  process.exit(1);
}
console.log(`OK: ${slugs.length} tools, each with a page.`);
