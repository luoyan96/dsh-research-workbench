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

async function localPaperResponse(route, signal) {
  const response = await fetch(PAPER_MATERIALS + route, { credentials: 'same-origin', signal });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw Error(data?.error || `无法读取论文资料（HTTP ${response.status}）`);
  }
  return response;
}

export function createMaterialSources(kind, extensions = []) {
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  const sources = [];
  if (host) sources.push({
    label: '资料库',
    host, kind,
    list: async () => {
      const data = await host.list({ kind, ...(extensions.length ? { extensions } : {}) });
      return !extensions.length ? data : {
        ...data,
        items: data.items.filter(item => extensions.some(extension => item.name.toLowerCase().endsWith(extension))),
      };
    },
    read: id => host.read({ kind, id }),
  });
  if (kind === 'reference') sources.push({
    label: '文献与论文',
    list: async signal => (await localPaperResponse('', signal)).json(),
    read: async (id, signal) => {
      const response = await localPaperResponse('/read?id=' + encodeURIComponent(id), signal);
      const encodedName = /filename\*=UTF-8''([^;]+)/i.exec(response.headers.get('content-disposition') || '')?.[1];
      if (!encodedName) throw Error('资料服务未返回有效文件名');
      return { name: decodeURIComponent(encodedName), bytes: await response.arrayBuffer() };
    },
  });
  return sources;
}

const selectionKey = item => item.source + ':' + item.id;

export function MaterialPicker({ id, label, sources, selected, onChange, multiple = false, disabled = false, max = 10 }) {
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
      return { items: data.items.map(item => ({ ...item, sourceAdapter: adapter })), warnings: data.warnings || [] };
    })).then(results => {
      if (controller.signal.aborted) return;
      const items = [], warnings = [];
      for (const [index, entry] of results.entries()) {
        if (entry.status === 'rejected') warnings.push(sources[index].label + '：' + entry.reason.message);
        else { items.push(...entry.value.items); warnings.push(...entry.value.warnings); }
      }
      setResult({ items, warnings });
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
    (!needle || [item.name, item.path, item.description].some(value => value?.toLocaleLowerCase().includes(needle))));
  const selectedKeys = new Set(selected.map(selectionKey));
  function toggle(item) {
    const key = selectionKey(item);
    if (selectedKeys.has(key)) onChange(selected.filter(value => selectionKey(value) !== key));
    else if (!multiple) { onChange([item]); setExpanded(false); }
    else if (selected.length < max) onChange([...selected, item]);
  }
  return <div className="drw-material-picker">
    <button type="button" aria-expanded={expanded} aria-controls={id} disabled={disabled || !sources.length} onClick={togglePicker}>{label}</button>
    {selected.length ? <ul className="drw-material-selected" aria-label="已选资料">{selected.map(item => <li key={selectionKey(item)}>
      <span title={item.path || item.name}>{item.name}</span>
      <button type="button" aria-label={'移除 ' + item.name} disabled={disabled} onClick={() => toggle(item)}>×</button>
    </li>)}</ul> : null}
    {expanded ? <div id={id} className="drw-material-library" aria-label={label} aria-busy={!result || undefined}>
      <div className="drw-material-filters">
        <input type="search" aria-label="搜索资料" placeholder="搜索资料" value={query} onChange={event => setQuery(event.target.value)} />
        <select aria-label="资料来源" value={source} onChange={event => setSource(event.target.value)}>
          <option value="">全部来源</option>
          {sourceOptions.map(value => <option key={value} value={value}>{MATERIAL_SOURCE_LABELS[value] || value}</option>)}
        </select>
        <button type="button" disabled={!result || disabled} onClick={load}>刷新</button>
      </div>
      {result?.warnings.length ? <ul className="drw-material-warnings" role="status">{result.warnings.map((message, index) => <li key={index}>{message}</li>)}</ul> : null}
      {!result ? <p role="status">正在读取资料…</p> : !visible.length ? <p>没有符合条件的资料。</p> :
        <ul className="drw-material-results">{visible.map(item => {
          const key = selectionKey(item), checked = selectedKeys.has(key);
          return <li key={key}><button type="button" aria-pressed={checked} disabled={disabled || (multiple && !checked && selected.length >= max)} onClick={() => toggle(item)}>
            <strong>{item.name}</strong>
            <small>{MATERIAL_SOURCE_LABELS[item.source] || item.source} · {EXTENT[item.availability] || '原文件'}</small>
            {item.path ? <span title={item.path}>{item.path}</span> : null}
            {item.description ? <span title={item.description}>{item.description}</span> : null}
          </button></li>;
        })}</ul>}
      {multiple && selected.length >= max ? <p role="status">最多选择 {max} 份参考资料。</p> : null}
    </div> : null}
  </div>;
}

export async function loadHostMaterials(selected, signal) {
  const entries = selected.filter(item => item.sourceAdapter.host);
  const result = new Map();
  if (!entries.length) return result;
  const host = entries[0].sourceAdapter.host;
  if (entries.length === 1 && !host.readMany) {
    const item = entries[0];
    result.set(item, await item.sourceAdapter.read(item.id, signal));
    return result;
  }
  if (!host.readMany) throw Error('当前桌面资料服务无法一次读取多份资料');
  const data = await host.readMany({ selections: entries.map(item => ({ kind: item.sourceAdapter.kind, id: item.id })) });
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
      form.append('referenceInfo', JSON.stringify({
        source: item.source, availability: item.availability,
        label: item.name?.slice(0, 280), sourcePath: item.path?.slice(0, 500),
      }));
      form.append('referenceText', text);
    } catch (error) {
      throw Error(item.name + '：' + error.message, { cause: error });
    }
  }
}
