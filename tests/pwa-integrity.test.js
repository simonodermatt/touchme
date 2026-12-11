import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(repoRoot, relPath), 'utf8');
}

test('no external CDN scripts, stylesheets, or fonts are referenced', () => {
  const allowedExternalLinks = new Set([
    'https://teenage.engineering/apps/ep-sample-tool',
    'https://settings.playtronica.com/#/touchme'
  ]);
  const srcFiles = fs
    .readdirSync(path.join(repoRoot, 'src'))
    .filter((f) => f.endsWith('.js'))
    .map((f) => `src/${f}`);
  const files = ['index.html', 'styles.css', 'sw.js', 'manifest.webmanifest', ...srcFiles];

  for (const rel of files) {
    const content = readRepoFile(rel);
    const urls = content.match(/https?:\/\/[^\s'"<>)]+/g) || [];
    for (const rawUrl of urls) {
      const cleaned = rawUrl.replace(/[.,;]+$/, '');
      assert.ok(
        allowedExternalLinks.has(cleaned),
        `Unexpected external URL in ${rel}: ${cleaned}`
      );
    }
    assert.equal(/@import\b/i.test(content), false, `Unexpected @import in ${rel}`);
  }

  // Strictly forbid external scripts, stylesheets, and fonts
  const html = readRepoFile('index.html');
  assert.equal(
    /<(?:script|link)\b[^>]*\b(?:src|href)=["']https?:\/\//i.test(html),
    false,
    'External <script> or <link> CDN resource found in index.html'
  );
  const css = readRepoFile('styles.css');
  assert.equal(
    /url\(\s*['"]?https?:\/\//i.test(css),
    false,
    'External url() asset found in styles.css'
  );
});

test('sw.js PRECACHE_ASSETS match all physical local app assets bidirectionally', () => {
  const swText = readRepoFile('sw.js');
  const match = swText.match(/const\s+PRECACHE_ASSETS\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(match, 'PRECACHE_ASSETS array must exist in sw.js');

  const precacheAssets = Array.from(match[1].matchAll(/'([^']+)'/g), (m) => m[1]);
  assert.ok(precacheAssets.length > 0, 'PRECACHE_ASSETS must not be empty');

  for (const asset of precacheAssets) {
    if (asset === './') continue;
    const rel = asset.replace(/^\.\//, '');
    assert.ok(
      fs.existsSync(path.join(repoRoot, rel)),
      `PRECACHE_ASSETS entry missing on disk: ${asset}`
    );
  }

  const expectedLocal = new Set(['./', './index.html']);
  const html = readRepoFile('index.html');
  for (const m of html.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) {
    expectedLocal.add(m[1]);
  }
  const manifest = JSON.parse(readRepoFile('manifest.webmanifest'));
  for (const icon of manifest.icons || []) {
    expectedLocal.add(icon.src);
  }
  for (const f of fs.readdirSync(path.join(repoRoot, 'src')).filter((x) => x.endsWith('.js'))) {
    expectedLocal.add(`./src/${f}`);
  }

  for (const local of expectedLocal) {
    assert.ok(
      precacheAssets.includes(local),
      `Local asset missing from sw.js PRECACHE_ASSETS: ${local}`
    );
  }
});

test('manifest.webmanifest and app icon binaries have valid metadata and dimensions', () => {
  const manifest = JSON.parse(readRepoFile('manifest.webmanifest'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 3);

  for (const icon of manifest.icons) {
    assert.ok(icon.src.startsWith('./'), `Icon src must be relative (./): ${icon.src}`);
    const rel = icon.src.replace(/^\.\//, '');
    assert.ok(fs.existsSync(path.join(repoRoot, rel)), `Manifest icon missing: ${icon.src}`);
  }

  const expectedPngs = [
    { file: 'icons/icon-192.png', width: 192, height: 192 },
    { file: 'icons/icon-512.png', width: 512, height: 512 },
    { file: 'icons/apple-touch-icon.png', width: 180, height: 180 }
  ];
  for (const { file, width, height } of expectedPngs) {
    const buf = fs.readFileSync(path.join(repoRoot, file));
    assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${file} invalid PNG signature`);
    assert.equal(buf.subarray(12, 16).toString('ascii'), 'IHDR', `${file} missing IHDR chunk`);
    assert.equal(buf.readUInt32BE(16), width, `${file} width mismatch`);
    assert.equal(buf.readUInt32BE(20), height, `${file} height mismatch`);
  }

  const svg = readRepoFile('icons/icon.svg').trim();
  assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), 'icon.svg must be valid SVG');
});

test('all getElementById references in src/*.js exist in index.html without duplicate IDs', () => {
  const html = readRepoFile('index.html');
  const htmlIds = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    assert.equal(htmlIds.has(m[1]), false, `Duplicate id in index.html: ${m[1]}`);
    htmlIds.add(m[1]);
  }

  const srcDir = path.join(repoRoot, 'src');
  for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith('.js'))) {
    const content = fs.readFileSync(path.join(srcDir, file), 'utf8');
    for (const m of content.matchAll(/getElementById\(\s*['"]([^'"]+)['"]\s*\)/g)) {
      assert.ok(htmlIds.has(m[1]), `${file} references missing DOM id: ${m[1]}`);
    }
  }
});
