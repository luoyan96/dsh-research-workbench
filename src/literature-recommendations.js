const sources = new Set(['personal', 'team', 'none', 'unavailable']);
const refreshFailureReasons = new Set(['model_unavailable', 'search_unavailable', 'refresh_unsupported', 'refresh_busy']);
const arxivId = /^(?:\d{4}\.\d{4,5}|[a-z][a-z.-]*\/\d{7})(?:v[1-9]\d{0,3})?$/i;
const invalid = () => new Error('Invalid literature recommendation data');

function boundedText(value, limit) {
  if (typeof value !== 'string') throw invalid();
  return value.slice(0, limit * 2).replace(/[\x00-\x1f\x7f\s]+/g, ' ').trim().slice(0, limit);
}

function textList(values, count, limit) {
  if (!Array.isArray(values)) throw invalid();
  return values.slice(0, count).map(value => boundedText(value, limit)).filter(Boolean);
}

function timestamp(value) {
  if (typeof value !== 'string' || value.length > 40 || !/^\d{4}-\d{2}-\d{2}T/.test(value) || !Number.isFinite(Date.parse(value))) {
    throw invalid();
  }
  return value;
}

function normalizePaper(paper) {
  if (!paper || typeof paper.id !== 'string' || paper.id.length > 64) throw invalid();
  const id = paper.id.trim().toLowerCase();
  if (!arxivId.test(id)) throw invalid();
  const title = boundedText(paper.title, 3000);
  const authors = textList(paper.authors, 100, 300);
  if (!title) throw invalid();
  const reason = boundedText(paper.reason ?? '', 1000);
  return {
    id,
    key: id.replace(/v\d+$/, ''),
    title,
    authors,
    summary: boundedText(paper.summary ?? '', 24000),
    published: paper.published == null ? null : timestamp(paper.published),
    updated: paper.updated == null ? null : timestamp(paper.updated),
    categories: textList(paper.categories ?? [], 30, 80),
    primaryClass: boundedText(paper.primaryClass ?? '', 80),
    doi: boundedText(paper.doi ?? '', 300),
    url: `https://arxiv.org/abs/${id}`,
    pdfUrl: `https://arxiv.org/pdf/${id}`,
    ...(reason && { reason }),
  };
}

const recommendationProvider = () => globalThis.window?.__DSH_WORKBENCH_LITERATURE__;
export const hasRecommendationProvider = () => typeof recommendationProvider()?.listRecommendations === 'function';
export const canRefreshRecommendations = () => recommendationProvider()?.canRefresh === true;

// The account-scoped provider owns both the published feed and manual refresh.
export async function loadRecommendations({ refresh = false, signal } = {}) {
  signal?.throwIfAborted();
  const bridge = recommendationProvider();
  if (typeof bridge?.listRecommendations !== 'function') return { source: 'none', directions: [], items: [] };

  const response = await bridge.listRecommendations({ refresh: refresh === true });
  signal?.throwIfAborted();
  if (!response || !sources.has(response.source) || !Array.isArray(response.items)) throw invalid();
  const { source, stale, updatedAt, reason } = response;
  if (stale !== undefined && typeof stale !== 'boolean') throw invalid();
  if ((source === 'none' || source === 'unavailable') && response.items.length) throw invalid();

  const items = [];
  const keys = new Set();
  for (const entry of response.items.slice(0, 50)) {
    const paper = normalizePaper(entry);
    if (keys.has(paper.key)) continue;
    keys.add(paper.key);
    items.push(paper);
  }
  return {
    source,
    directions: textList(response.directions, 12, 200),
    items,
    ...(stale !== undefined && { stale }),
    ...(updatedAt !== undefined && { updatedAt: timestamp(updatedAt) }),
    ...(refreshFailureReasons.has(reason) && { reason }),
  };
}
