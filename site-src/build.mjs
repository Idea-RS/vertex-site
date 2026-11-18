// Renders every page but home into public/<path>index.html (npm run pages). Each page is a small module in pages/;
// the shell they share is layout.mjs. The output is committed, so Vercel and Vite serve it as plain files.
import { mkdirSync, writeFileSync } from 'node:fs';
import { page } from './layout.mjs';

const MODULES = ['flip', 'how-it-works', 'samples', 'use-cases', 'security', 'about', 'resources', 'legal'];
const PUBLIC = new URL('../public/', import.meta.url);

const written = [];
for (const name of MODULES) {
  const { default: pages } = await import(`./pages/${name}.mjs`);
  for (const p of pages) {
    const dir = new URL(`.${p.path}`, PUBLIC);
    mkdirSync(dir, { recursive: true });
    writeFileSync(new URL('index.html', dir), page(p));
    written.push(p.path);
  }
}
console.log(`${written.length} pages: ${written.join(' ')}`);
