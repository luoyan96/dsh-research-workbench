import * as React from 'react';

const PAPER_MATERIALS = '/research-workbench/paper-materials';
const PDF_ASSETS = '/research-workbench/literature/assets/';
const ONE_MIB = 1024 * 1024;
const MAX_REFERENCE_BYTES = 25 * ONE_MIB;
const MAX_TOTAL_BYTES = 80 * ONE_MIB;
const MAX_EXTRACTED_TEXT = 128 * 1024;
export const MATERIAL_SOURCE_LABELS = {
  team: '团队资料', personal: '个人资料', literature: '文献工作台', paper: '论文草稿', local: '本地文件',
};
const EXTENT = { file: '原文件', text: '正文', metadata: '元数据' };
const REPRESENTATION = { fulltext: '全文 PDF', metadata: '题录与元数据', notes: '笔记', text: '正文', original: '原文件' };
const TEAM_GIT_READ_HELP = '团队 Git 单份直读上限为 20 MiB，Git LFS 原件需通过其他已授权来源选用。';

export function materialSourceLocation(item) {
  const origin = item.provenance;
  if (origin?.kind === 'team-git') return origin.repository + ' / ' + origin.path;
  return item.sourcePath || origin?.path || (/^(?:[a-z]:[\\/]|[\\/])/i.test(item.path || '') ? '' : item.path) || '';
}

export function teamGitMaterialLink(item) {
  const origin = item.provenance;
  if (origin?.kind !== 'team-git' || !/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/i.test(origin.revision)) return '';
  const repository = /^(?:https:\/\/)?github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i.exec(origin.repository);
  const segments = origin.path?.split('/') || [];
  if (!repository || [repository[1], repository[2], ...segments].some(part =>
    !part || part === '.' || part === '..' || /[\\\x00-\x1f\x7f]/.test(part))) return '';
  return 'https://github.com/' + repository[1] + '/' + repository[2] + '/blob/' + origin.revision + '/' +
    segments.map(encodeURIComponent).join('/');
}

export function materialSelectionKey(item) {
  const origin = item.provenance;
  if (!origin) return item.source + ':' + item.id;
  return JSON.stringify([origin.kind, origin.repository, origin.path, origin.id, representationOf(item)]);
}

function representationOf(item, filename) {
  if (item.availability === 'metadata') return 'metadata';
  if (item.availability === 'file' && /\.pdf$/i.test(filename || item.provenance?.path || item.name)) return 'fulltext';
  return item.representation || (item.availability === 'text' ? 'text' : 'original');
}

export function materialReferenceInfo(item, filename) {
  const representation = representationOf(item, filename);
  const provenance = item.provenance || (item.source === 'personal' && item.path ?
    { kind: 'personal', path: item.path.replace(/\\/g, '/') } : undefined);
  return {
    source: item.source, availability: item.availability, representation, provenance,
    label: (item.title || item.name)?.slice(0, 280), sourcePath: materialSourceLocation(item).slice(0, 1200),
  };
}

async function localPaperResponse(route, signal) {
  const response = await fetch(PAPER_MATERIALS + route, { credentials: 'same-origin', signal });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw Error(data?.error || `无法读取论文资料（HTTP ${response.status}）`);
  }
  return response;
}

export function createMaterialSources(kind, extensions = [], allowedSources = []) {
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  const sources = [];
  const filterList = data => ({
    ...data,
    items: data.items.filter(item =>
      (!allowedSources.length || allowedSources.includes(item.source)) &&
      (!extensions.length || extensions.some(extension => item.name.toLowerCase().endsWith(extension)))),
  });
  if (host && (!allowedSources.length || allowedSources.includes('team') || allowedSources.includes('personal'))) sources.push({
    label: '资料库',
    host, kind,
    list: async () => {
      let data;
      try {
        data = await host.list({ kind, ...(extensions.length ? { extensions } : {}) });
      } catch (error) {
        // Older desktop bridges accepted extension filters for templates only.
        if (kind !== 'reference' || !extensions.length || !error?.message?.includes('模板格式无效')) throw error;
        data = await host.list({ kind });
      }
      const warnings = data.warnings || [];
      return filterList({
        ...data,
        warnings: warnings.filter(message => message !== TEAM_GIT_READ_HELP),
        teamGitReadHelp: warnings.includes(TEAM_GIT_READ_HELP) ? TEAM_GIT_READ_HELP : '',
      });
    },
    read: id => host.read({ kind, id }),
  });
  if (kind === 'reference' && (!allowedSources.length || allowedSources.includes('literature') || allowedSources.includes('paper'))) sources.push({
    label: '文献与论文',
    list: async signal => filterList(await (await localPaperResponse('', signal)).json()),
    read: async (id, signal) => {
      const response = await localPaperResponse('/read?id=' + encodeURIComponent(id), signal);
      const encodedName = /filename\*=UTF-8''([^;]+)/i.exec(response.headers.get('content-disposition') || '')?.[1];
      if (!encodedName) throw Error('资料服务未返回有效文件名');
      return { name: decodeURIComponent(encodedName), bytes: await response.arrayBuffer() };
    },
  });
  return sources;
}

export function createTeamLiteratureSource() {
  const [adapter] = createMaterialSources('reference', ['.pdf'], ['team']);
  if (!adapter) return null;
  return {
    ...adapter,
    async list(signal) {
      const data = await adapter.list(signal);
      signal?.throwIfAborted();
      const items = new Map();
      for (const item of data.items) {
        if (item.provenance?.kind !== 'team-git' || !/\.pdf$/i.test(item.provenance.path) || item.availability !== 'file') continue;
        const entry = { ...item, representation: 'fulltext', sourceAdapter: adapter };
        items.set(materialSelectionKey(entry), entry);
      }
      return { ...data, items: [...items.values()] };
    },
  };
}

export function TeamGitReadHelp({ message }) {
  return message ? <details className="drw-material-source-help">
    <summary>团队 Git 原件读取说明</summary>
    <p>{message}</p>
  </details> : null;
}

export function createHandoffMaterials(pending) {
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  if (!host?.readUseIn || !pending?.id || !Array.isArray(pending.items)) return [];
  const sourceAdapter = {
    host, kind: 'reference', handoffId: pending.id,
    async read(id) {
      const [reference] = await host.readUseIn({ id: pending.id, selectionIds: [id] });
      return reference;
    },
  };
  return pending.items.map(item => ({ ...item, sourceAdapter }));
}

export function MaterialPicker({ id, label, sources, selected, onChange, multiple = false, disabled = false, max = 10, empty = '没有符合条件的资料。' }) {
  const [expanded, setExpanded] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [source, setSource] = React.useState('');
  const [result, setResult] = React.useState(null);
  const pending = React.useRef(null);
  React.useEffect(() => () => pending.current?.abort(), []);

  function load() {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setResult(null);
    Promise.allSettled(sources.map(async adapter => {
      const data = await adapter.list(controller.signal);
      return { ...data, items: data.items.map(item => ({ ...item, sourceAdapter: adapter })) };
    })).then(results => {
      if (controller.signal.aborted) return;
      const items = [], warnings = [];
      let teamGitReadHelp = '';
      for (const [index, entry] of results.entries()) {
        if (entry.status === 'rejected') warnings.push(sources[index].label + '：' + entry.reason.message);
        else {
          items.push(...entry.value.items);
          warnings.push(...(entry.value.warnings || []));
          teamGitReadHelp ||= entry.value.teamGitReadHelp || '';
        }
      }
      setResult({ items: [...new Map(items.map(item => [materialSelectionKey(item), item])).values()], warnings, teamGitReadHelp });
    });
  }
  function togglePicker() {
    if (expanded) pending.current?.abort();
    else load();
    setExpanded(!expanded);
  }

  const items = result?.items || [];
  const sourceOptions = [...new Set(items.map(item => item.source))];
  const needle = query.trim().toLocaleLowerCase();
  const visible = items.filter(item => (!source || item.source === source) &&
    (!needle || [item.name, item.title, materialSourceLocation(item), item.description].some(value => value?.toLocaleLowerCase().includes(needle))));
  const selectedKeys = new Set(selected.map(materialSelectionKey));
  function toggle(item) {
    const key = materialSelectionKey(item);
    if (selectedKeys.has(key)) onChange(selected.filter(value => materialSelectionKey(value) !== key));
    else if (!multiple) { onChange([item]); setExpanded(false); }
    else if (selected.length < max) onChange([...selected, item]);
  }
  return <div className="drw-material-picker">
    <button type="button" aria-expanded={expanded} aria-controls={id} disabled={disabled || !sources.length} onClick={togglePicker}>{label}</button>
    {selected.length ? <ul className="drw-material-selected" aria-label="已选资料">{selected.map(item => <li key={materialSelectionKey(item)}>
      <span title={materialSourceLocation(item) || item.name}>{item.title || item.name}</span>
      <button type="button" aria-label={'移除 ' + item.name} disabled={disabled} onClick={() => toggle(item)}>×</button>
    </li>)}</ul> : null}
    {expanded ? <div id={id} className="drw-material-library" aria-label={label} aria-busy={!result || undefined}>
      <div className="drw-material-filters">
        <input type="search" aria-label="搜索资料" placeholder="搜索资料" value={query} onChange={event => setQuery(event.target.value)} />
        {sourceOptions.length > 1 || source ? <select aria-label="资料来源" value={source} onChange={event => setSource(event.target.value)}>
          <option value="">全部来源</option>
          {sourceOptions.map(value => <option key={value} value={value}>{MATERIAL_SOURCE_LABELS[value] || value}</option>)}
        </select> : null}
        <button type="button" disabled={!result || disabled} onClick={load}>刷新</button>
      </div>
      {result?.warnings.length ? <ul className="drw-material-warnings" role="status">{result.warnings.map((message, index) => <li key={index}>{message}</li>)}</ul> : null}
      {!result ? <p role="status">正在读取资料…</p> : !visible.length ? <p>{query || source ? '没有符合条件的资料。' : empty}</p> :
        <ul className="drw-material-results">{visible.map(item => {
          const key = materialSelectionKey(item), checked = selectedKeys.has(key), location = materialSourceLocation(item);
          return <li key={key}><button type="button" aria-pressed={checked} disabled={disabled || (multiple && !checked && selected.length >= max)} onClick={() => toggle(item)}>
            <strong>{item.title || item.name}</strong>
            <small>{MATERIAL_SOURCE_LABELS[item.source] || item.source} · {REPRESENTATION[representationOf(item)] || EXTENT[item.availability] || '原文件'}</small>
            {location ? <span title={location}>{location}</span> : null}
            {item.description ? <span title={item.description}>{item.description}</span> : null}
          </button></li>;
        })}</ul>}
      {visible.some(item => item.provenance?.kind === 'team-git') ? <TeamGitReadHelp message={result?.teamGitReadHelp} /> : null}
      {multiple && selected.length >= max ? <p role="status">最多选择 {max} 份参考资料。</p> : null}
    </div> : null}
  </div>;
}

export async function loadHostMaterials(selected, signal) {
  const entries = selected.filter(item => item.sourceAdapter.host);
  const result = new Map();
  if (!entries.length) return result;
  signal?.throwIfAborted();
  const { host } = entries[0].sourceAdapter;
  const handoff = entries.filter(item => item.sourceAdapter.handoffId);
  const handoffId = handoff[0]?.sourceAdapter.handoffId;
  if (handoff.some(item => item.sourceAdapter.handoffId !== handoffId)) throw Error('请重新选择同一批带入资料');
  if (entries.length === 1 && !handoffId && !host.readMany) {
    const item = entries[0];
    result.set(item, await item.sourceAdapter.read(item.id, signal));
    signal?.throwIfAborted();
    return result;
  }
  if (!handoffId && !host.readMany) throw Error('当前桌面资料服务无法一次读取多份资料');
  const selections = entries.filter(item => !item.sourceAdapter.handoffId)
    .map(item => ({ kind: item.sourceAdapter.kind, id: item.id }));
  // The desktop host checks the click's user activation before opening its native confirmation.
  const data = handoffId ? await host.readUseIn({ id: handoffId, selectionIds: handoff.map(item => item.id), selections }) :
    await host.readMany({ selections });
  signal?.throwIfAborted();
  for (const item of entries) {
    const value = data.find(record => record.kind === item.sourceAdapter.kind && record.id === item.id);
    if (!value) throw Error('无法读取所选资料：' + item.name);
    result.set(item, value);
  }
  return result;
}

export function readSelectedMaterial(item, signal, hostMaterials) {
  return hostMaterials?.get(item) || item.sourceAdapter.read(item.id, signal);
}

async function extractPdfText(bytes, signal) {
  if (signal?.aborted) return '';
  let task;
  const stop = () => { if (task) void task.destroy().catch(() => {}); };
  try {
    const moduleUrl = PDF_ASSETS + 'pdf.min.mjs', pdf = await import(moduleUrl);
    if (signal?.aborted) return '';
    pdf.GlobalWorkerOptions.workerSrc = PDF_ASSETS + 'pdf.worker.min.mjs';
    task = pdf.getDocument({
      data: new Uint8Array(bytes.slice(0)), isEvalSupported: false, enableXfa: false,
      standardFontDataUrl: PDF_ASSETS + 'standard_fonts/', wasmUrl: PDF_ASSETS + 'wasm/',
    });
    signal?.addEventListener('abort', stop, { once: true });
    const document = await task.promise;
    let text = '', count = 0;
    for (let page = 1; page <= Math.min(document.numPages, 100); page++) {
      const content = await (await document.getPage(page)).getTextContent();
      const value = content.items.map(item => item.str ? item.str + (item.hasEOL ? '\n' : ' ') : '').join('').trim();
      if (value) text += '\n\n[第 ' + page + ' 页]\n' + value.slice(0, MAX_EXTRACTED_TEXT - text.length);
      count = page;
      if (text.length >= MAX_EXTRACTED_TEXT) break;
    }
    if (!text) return '';
    const limited = count < document.numPages || text.length >= MAX_EXTRACTED_TEXT;
    return text.trim().slice(0, MAX_EXTRACTED_TEXT / 2) + (limited || text.trim().length > MAX_EXTRACTED_TEXT / 2 ? '\n\n[提取内容达到长度或页数上限]' : '');
  } catch {
    return '';
  } finally {
    signal?.removeEventListener('abort', stop);
    if (task && !signal?.aborted) await task.destroy().catch(() => {});
  }
}

export async function appendMaterialReferences(form, selected, signal, hostMaterials) {
  hostMaterials ??= await loadHostMaterials(selected, signal);
  let total = 0;
  for (const item of selected) {
    signal?.throwIfAborted();
    try {
      const { name, bytes } = await readSelectedMaterial(item, signal, hostMaterials);
      signal?.throwIfAborted();
      total += bytes.byteLength;
      if (!bytes.byteLength || bytes.byteLength > MAX_REFERENCE_BYTES || total > MAX_TOTAL_BYTES) {
        throw Error('参考资料单份最大 25 MiB，合计最大 80 MiB');
      }
      const text = /\.pdf$/i.test(name) ? await extractPdfText(bytes, signal) : '';
      signal?.throwIfAborted();
      form.append('references', new Blob([bytes]), name);
      form.append('referenceInfo', JSON.stringify(materialReferenceInfo(item, name)));
      form.append('referenceText', text);
    } catch (error) {
      throw Error(item.name + '：' + error.message, { cause: error });
    }
  }
}
