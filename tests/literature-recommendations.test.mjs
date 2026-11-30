import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canRefreshRecommendations, loadRecommendations } from '../src/literature-recommendations.js';

test('the recommendation adapter supports clients without a provider', async () => {
  assert.equal(canRefreshRecommendations(), false);
  assert.deepEqual(await loadRecommendations(), { source: 'none', directions: [], items: [] });
});

test('a recommendation feed preserves provider order and builds canonical arXiv links', async t => {
  const paper = { id: '2502.12345v2', title: ' A paper ', authors: [' A. Author '] };
  globalThis.window = { __DSH_WORKBENCH_LITERATURE__: { async listRecommendations(options) {
    assert.deepEqual(options, { refresh: true });
    return {
      source: 'personal', directions: ['  Learning\n theory '], stale: true, updatedAt: '2025-02-10T00:00:00Z',
      items: [
        { ...paper, key: 'forged', url: 'javascript:alert(1)', reason: 'Matches direction', summary: 's'.repeat(25000) },
        { ...paper, id: '2502.12345v3' },
        { ...paper, id: ' CS/9901001V1 ' },
      ],
    };
  } } };
  t.after(() => { delete globalThis.window; });

  assert.equal(canRefreshRecommendations(), false);
  const feed = await loadRecommendations({ refresh: true });
  assert.equal(feed.source, 'personal');
  assert.deepEqual(feed.directions, ['Learning theory']);
  assert.equal(feed.stale, true);
  assert.equal(feed.updatedAt, '2025-02-10T00:00:00Z');
  assert.deepEqual(feed.items.map(item => item.id), ['2502.12345v2', 'cs/9901001v1']);
  assert.equal(feed.items[0].key, '2502.12345');
  assert.equal(feed.items[0].url, 'https://arxiv.org/abs/2502.12345v2');
  assert.equal(feed.items[1].pdfUrl, 'https://arxiv.org/pdf/cs/9901001v1');
  assert.equal(feed.items[0].title, 'A paper');
  assert.deepEqual(feed.items[0].authors, ['A. Author']);
  assert.equal(feed.items[0].reason, 'Matches direction');
  assert.equal(feed.items[0].summary.length, 24000);
});

test('a refresh-capable provider distinguishes search states and recognized failure reasons', async t => {
  const empty = { source: 'team', directions: ['Vision'], items: [] };
  const snapshot = { ...empty, updatedAt: '2025-02-10T00:00:00Z' };
  let response = empty;
  globalThis.window = { __DSH_WORKBENCH_LITERATURE__: {
    canRefresh: true, listRecommendations: async () => response,
  } };
  t.after(() => { delete globalThis.window; });

  assert.equal(canRefreshRecommendations(), true);
  assert.deepEqual(await loadRecommendations(), empty);
  response = snapshot;
  assert.deepEqual(await loadRecommendations({ refresh: true }), snapshot);
  for (const reason of ['model_unavailable', 'search_unavailable', 'refresh_unsupported', 'refresh_busy']) {
    response = { ...snapshot, stale: true, reason };
    assert.deepEqual(await loadRecommendations({ refresh: true }), response);
  }
  response = { ...snapshot, reason: 'new_server_reason' };
  assert.deepEqual(await loadRecommendations({ refresh: true }), snapshot);
});

test('malformed feeds are rejected and cancelled loads are discarded', async t => {
  const controller = new AbortController();
  const bridge = { async listRecommendations() {
    return { source: 'team', directions: [], items: [{ id: 'https://other.example/paper' }] };
  } };
  globalThis.window = { __DSH_WORKBENCH_LITERATURE__: bridge };
  t.after(() => { delete globalThis.window; });

  await assert.rejects(loadRecommendations(), /Invalid literature recommendation data/);
  let calls = 0;
  bridge.listRecommendations = async options => {
    assert.deepEqual(options, { refresh: false });
    calls += 1;
    controller.abort();
    return { source: 'none', directions: [], items: [] };
  };
  await assert.rejects(loadRecommendations({ signal: controller.signal }), { name: 'AbortError' });
  await assert.rejects(loadRecommendations({ signal: controller.signal }), { name: 'AbortError' });
  assert.equal(calls, 1);
});
