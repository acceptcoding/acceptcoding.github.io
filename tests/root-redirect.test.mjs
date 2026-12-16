import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>(!function\(\)\{if\(location\.pathname[\s\S]*?)<\/script>/)?.[1];

function run({ pathname = '/', search = '', stored = null, languages = [], storageThrows = false } = {}) {
  const target = [];
  const context = {
    location: { pathname, search, replace: (url) => target.push(url) },
    navigator: { languages, language: languages[0] },
    localStorage: { getItem: () => { if (storageThrows) throw new Error('SecurityError'); return stored; } },
  };
  vm.runInNewContext(script, context);
  return target;
}

test('the root page carries the language redirect', () => {
  assert.ok(script, 'redirect script not found in index.html');
});

test('the root sends the visitor to the saved language, else the browser language, else English', () => {
  assert.deepEqual(run({ stored: 'es', languages: ['pt-BR'] }), ['/es/']);
  assert.deepEqual(run({ languages: ['pt-BR'] }), ['/pt/']);
  assert.deepEqual(run({ languages: ['es-MX'] }), ['/es/']);
  assert.deepEqual(run({ languages: ['de-DE'] }), ['/en/']);
  assert.deepEqual(run({}), ['/en/']);
});

test('the redirect still happens when the browser blocks localStorage', () => {
  assert.deepEqual(run({ storageThrows: true, languages: ['pt-BR'] }), ['/pt/']);
  assert.deepEqual(run({ storageThrows: true }), ['/en/']);
});

test('other paths and the legacy flag are left alone', () => {
  assert.deepEqual(run({ pathname: '/pt/daily/' }), []);
  assert.deepEqual(run({ search: '?legacy=1' }), []);
});
