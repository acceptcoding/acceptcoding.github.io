import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../404.html', import.meta.url), 'utf8');
const script = html.match(/<script data-dated-route>([\s\S]*?)<\/script>/)?.[1];
const DAILY_PAGE = '<!doctype html><html><head><link rel="canonical" href="/pt/daily/"></head><body>daily</body></html>';

class FixedDate extends Date {
  constructor(...args) { if (args.length) super(...args); else super(2026, 11, 17, 10, 0, 0); }
}

async function run(pathname, { ok = true } = {}) {
  const fetched = [];
  const written = [];
  const styles = [];
  const context = {
    Date: FixedDate,
    location: { pathname },
    document: {
      head: { appendChild: (node) => styles.push(node) },
      createElement: () => ({ remove() { this.removed = true; } }),
      open: () => written.push('open'),
      write: (text) => written.push(text),
      close: () => written.push('close'),
    },
    fetch: (url) => { fetched.push(url); return Promise.resolve({ ok, text: () => Promise.resolve(DAILY_PAGE) }); },
    Promise,
  };
  vm.runInNewContext(script, context);
  await new Promise((resolve) => setImmediate(resolve));
  return { fetched, written, styles };
}

test('the 404 page carries the dated-route handler', () => {
  assert.ok(script, 'dated route script not found in 404.html');
});

test('a valid past or current date is rendered from the daily page, with the dated canonical', async () => {
  const { fetched, written, styles } = await run('/pt/challenges/2026-12-17/');
  assert.deepEqual(fetched, ['/pt/daily/']);
  assert.equal(written[0], 'open');
  assert.match(written[1], /<link rel="canonical" href="\/pt\/challenges\/2026-12-17\/">/);
  assert.equal(written[2], 'close');
  assert.equal(styles.length, 1);
});

test('every language and the legacy previous path are handled', async () => {
  assert.deepEqual((await run('/en/challenges/2026-10-01/')).fetched, ['/en/daily/']);
  assert.deepEqual((await run('/es/previous/2026-10-01')).fetched, ['/es/daily/']);
});

test('future dates, dates before launch and impossible dates stay a 404', async () => {
  for (const path of ['/pt/challenges/2026-12-18/', '/pt/challenges/2026-09-20/', '/pt/challenges/2026-02-30/', '/pt/challenges/abc/', '/pt/daily/', '/xx/challenges/2026-12-01/']) {
    const { fetched, written } = await run(path);
    assert.deepEqual(fetched, [], path);
    assert.deepEqual(written, [], path);
  }
});

test('when the daily page cannot be fetched the 404 content is shown again', async () => {
  const { written, styles } = await run('/pt/challenges/2026-12-17/', { ok: false });
  assert.deepEqual(written, []);
  assert.equal(styles[0].removed, true);
});
