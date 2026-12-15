import test from 'node:test';
import assert from 'node:assert/strict';
import { API_TIMEOUT_MS, userInfo, userStatus } from '../js/codeforces.js';

// The request queue spaces calls 2 s apart and the timeout is 8 s; both use setTimeout.
// Running timer callbacks immediately keeps the tests fast while still exercising the paths.
async function withStubs({ fetch, immediateTimers = true }, body) {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  globalThis.fetch = fetch;
  if (immediateTimers) globalThis.setTimeout = (callback) => { callback(); return 1; };
  try { await body(); } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
}
const ok = (result) => ({ ok: true, status: 200, json: async () => ({ status: 'OK', result }) });

test('Codeforces requests abort instead of leaving the page loading forever', async () => {
  let observedSignal;
  await withStubs({
    fetch: (_url, options) => {
      observedSignal = options.signal;
      return observedSignal.aborted
        ? Promise.reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))
        : new Promise(() => {});
    },
  }, async () => {
    await assert.rejects(userInfo('anyone'), new RegExp(`timed out after ${API_TIMEOUT_MS / 1000}s`));
    assert.equal(observedSignal?.aborted, true);
  });
});

test('an unknown handle is reported with a stable error code, not as a generic failure', async () => {
  await withStubs({
    fetch: async () => ({ ok: false, status: 400, json: async () => ({ status: 'FAILED', comment: 'handles: User with handle nobody not found' }) }),
  }, async () => {
    await assert.rejects(userInfo('nobody'), (error) => error.code === 'HANDLE_NOT_FOUND');
  });
});

test('a non-JSON server failure surfaces the HTTP status and has no handle-not-found code', async () => {
  await withStubs({
    fetch: async () => ({ ok: false, status: 503, json: async () => { throw new SyntaxError('not json'); } }),
  }, async () => {
    await assert.rejects(userInfo('anyone'), (error) => /HTTP 503/.test(error.message) && error.code === undefined);
  });
});

test('a failed request does not poison the queue for the next one', async () => {
  let calls = 0;
  await withStubs({
    fetch: async () => (++calls === 1 ? { ok: false, status: 500, json: async () => ({}) } : ok([{ handle: 'a' }])),
  }, async () => {
    await assert.rejects(userInfo('a'));
    assert.deepEqual(await userInfo('a'), [{ handle: 'a' }]);
  });
});

test('submission history pages until a short page or until it reaches older than the cutoff', async () => {
  const pages = [];
  const full = (start) => Array.from({ length: 1000 }, (_, i) => ({ id: start + i, creationTimeSeconds: 5000 - (start + i) }));
  await withStubs({
    fetch: async (url) => {
      const from = Number(new URL(url).searchParams.get('from'));
      pages.push(from);
      return ok(from === 1 ? full(0) : from === 1001 ? full(1000) : [{ id: 1, creationTimeSeconds: 1 }]);
    },
  }, async () => {
    assert.equal((await userStatus('a')).length, 2001);
    assert.deepEqual(pages, [1, 1001, 2001]);
    pages.length = 0;
    assert.equal((await userStatus('a', { beforeSeconds: 4500 })).length, 1000);
    assert.deepEqual(pages, [1]);
  });
});
