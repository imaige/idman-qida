import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));

test('service worker bütün tətbiq fayllarını keşləyir', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const listed = [...sw.matchAll(/'\.\/([^']+)'/g)].map((m) => m[1]);
  const actual = ['js', 'data', 'icons'].flatMap(walk).concat(['index.html', 'app.css', 'manifest.webmanifest']);
  assert.deepEqual(actual.filter((f) => !listed.includes(f)), []);
  assert.deepEqual(listed.filter((f) => !fs.existsSync(f)), []);
});

test('runtime-da xarici URL sorğusu yoxdur', () => {
  for (const f of walk('js')) {
    const src = fs.readFileSync(f, 'utf8');
    assert.doesNotMatch(src, /fetch\(\s*['"`]https?:/, f);
  }
});
