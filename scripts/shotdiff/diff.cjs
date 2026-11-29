// Compare each approved/mine pair that capture.cjs wrote, with pixelmatch (threshold 0.1, its default); write the
// diff images and diff.json, and print the % of pixels that differ. A pair above 0.5% means something differs.
// Usage: NODE_PATH=<dir with pixelmatch@5 and pngjs>/node_modules node scripts/shotdiff/diff.cjs <outDir>
const path = require('path');
const fs = require('fs');
const dir = process.argv[2];
const { PNG } = require('pngjs');
const pixelmatch = require('pixelmatch');

const a = path.join(dir, 'approved');
const b = path.join(dir, 'mine');
const d = path.join(dir, 'diff');
fs.mkdirSync(d, { recursive: true });
const rows = [];
for (const f of fs.readdirSync(a).filter((x) => x.endsWith('.png')).sort()) {
  if (!fs.existsSync(path.join(b, f))) { rows.push({ f, pct: 'missing' }); continue; }
  const A = PNG.sync.read(fs.readFileSync(path.join(a, f)));
  const B = PNG.sync.read(fs.readFileSync(path.join(b, f)));
  if (A.width !== B.width || A.height !== B.height) { rows.push({ f, pct: 'size' }); continue; }
  const D = new PNG({ width: A.width, height: A.height });
  const n = pixelmatch(A.data, B.data, D.data, A.width, A.height, { threshold: 0.1 });
  let strict = 0;
  for (let i = 0; i < A.data.length; i += 4) if (A.data[i] !== B.data[i] || A.data[i + 1] !== B.data[i + 1] || A.data[i + 2] !== B.data[i + 2]) strict++;
  if (n) fs.writeFileSync(path.join(d, f), PNG.sync.write(D));
  rows.push({ f, n, pct: (100 * n) / (A.width * A.height), strictPct: (100 * strict) / (A.width * A.height) });
}
for (const f of fs.readdirSync(b).filter((x) => x.endsWith('.png'))) if (!fs.existsSync(path.join(a, f))) rows.push({ f, pct: 'extra in mine' });
fs.writeFileSync(path.join(dir, 'diff.json'), JSON.stringify(rows, null, 2));
for (const r of rows) console.log(`${r.f.padEnd(16)} ${typeof r.pct === 'number' ? r.pct.toFixed(3) + '%' : r.pct}${r.strictPct !== undefined ? `   (any-change ${r.strictPct.toFixed(3)}%)` : ''}`);
const max = Math.max(...rows.filter((r) => typeof r.pct === 'number').map((r) => r.pct));
console.log(`max ${max.toFixed(3)}%  over 0.5%: ${rows.filter((r) => typeof r.pct !== 'number' || r.pct > 0.5).map((r) => r.f).join(', ') || 'none'}`);
