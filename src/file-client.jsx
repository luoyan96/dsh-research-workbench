import * as React from 'react';
import { IconUpload, IconFileText, IconPresentation, IconArrowLeft, IconChevronLeft, IconChevronRight, IconRefresh, IconDownload, IconExternalLink, IconHistory, IconPlus, IconX } from '@tabler/icons-react';
import fileCss from './file-client.css';
import materialCss from './material-picker.css';
import { appendMaterialReferences, createHandoffMaterials, createMaterialSources, loadHostMaterials, MATERIAL_SOURCE_LABELS, MaterialPicker, materialReferenceInfo, materialSelectionKey, materialSourceLocation, readSelectedMaterial, teamGitMaterialLink } from './material-picker.jsx';
export { appendMaterialReferences, createHandoffMaterials, createMaterialSources, MaterialPicker, materialSourceLocation, teamGitMaterialLink };
export const css = fileCss + materialCss;

const API = '/research-workbench/files';
const ACCEPT = { proposal: '.docx,.dotx', slides: '.pptx,.potx', ip: '.docx,.dotx' };
const TYPES = { proposal: 'DOCX、DOTX', slides: 'PPTX、POTX', ip: 'DOCX、DOTX' };
const DOCUMENT_TYPES = [
  { purpose: 'project-proposal', kind: 'proposal', label: '项目申报书' },
  { purpose: 'patent-disclosure', kind: 'ip', label: '专利技术交底书' },
  { purpose: 'software-copyright', kind: 'ip', label: '软件著作权材料' },
];
const PURPOSE_LABELS = Object.fromEntries([
  ...DOCUMENT_TYPES.map(({ purpose, label }) => [purpose, label]),
  ['group-meeting', '组会汇报'], ['competition-document', '参赛文档'], ['competition-slides', '参赛 PPT'],
]);
const KIND_LABELS = { proposal: '项目书', ip: '专利与软著', slides: 'PPT' };
const DOCUMENT_KINDS = ['proposal', 'ip'];
const TEAM_TEMPLATES = ['team'];
const REPRESENTATION_LABELS = { fulltext: '全文 PDF', metadata: '题录', notes: '笔记', text: '正文', original: '原文件' };
const STORE = 'research-workbench.files.v1.';
function stored(key, fallback = '') { try { return localStorage.getItem(STORE + key) || fallback; } catch { return fallback; } }
function remember(key, value) { try { if (value) localStorage.setItem(STORE + key, value); else localStorage.removeItem(STORE + key); } catch { /* Persistence may be disabled by browser policy; Host files and sessions still persist. */ } }
async function request(route, options = {}) {
  const response = await fetch(API + route, { credentials: 'same-origin', ...options, headers: { ...(typeof options.body === 'string' ? { 'content-type': 'application/json' } : {}), 'x-research-workbench-files': '1', ...options.headers } });
  let data;
  try { data = await response.json(); } catch { throw Error(`文件服务不可用（HTTP ${response.status}）`); }
  if (!response.ok || !data?.ok) throw Object.assign(Error(data?.error || '文件操作失败'), { code: data?.code });
  return data;
}
const post = (route, data = {}) => request(route, { method: 'POST', body: JSON.stringify(data) });
const fileRoute = item => '/' + encodeURIComponent(item.id);
const readableDate = value => value ? new Date(value).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';

/** Only public DSH Session references and its Conversation Factory cross into the file page. */
export function createRuntime(ctx) {
  const pending = new Map();
  return {
    async ensureSession(item) {
      if (item.sessionId) return item;
      let created = pending.get(item.id);
      if (!created) { created = ctx.sessions.create({ cwd: item.directory }); pending.set(item.id, created); created.catch(() => { pending.delete(item.id); }); }
      const sessionId = await created;
      const result = await post(fileRoute(item) + '/session', { sessionId, revision: item.revision });
      pending.delete(item.id); return result.item;
    },
    async retain(item, signal) {
      const reference = ctx.sessions.retain(item.sessionId, { source: 'research-workbench-file', signal });
      try { await reference.ready; return reference; }
      catch (error) { reference.release(); throw error; }
    },
    seed(reference, draft) {
      if (!draft.trim()) return true;
      const scope = ctx.sessions.scope(reference.sessionId), conversation = scope.get('conversation');
      const input = conversation.input.for(scope);
      const saved = input.draftSnapshot.text;
      if (saved.trim()) return saved === draft;
      input.actions.setDraft(draft); input.actions.persistDraft();
      return true;
    },
  };
}

export function BoundConversation(props) {
  const session = props.useSession(value => value);
  const input = props.useInput(value => value);
  props.useUpdateGuard('file-session-' + props.sessionId, !!(typeof input?.draft === 'string' ? input.draft : input?.draft?.text), !!session?.running);
  return <div className="drw-file-native-chat">{props.renderFactorySlot('conversation.content', { variant: 'embedded', phase: 'active', hero: false })}</div>;
}

export function useMaterialHandoff(target) {
  const [pending, setPending] = React.useState(null);
  const host = window.__DSH_WORKBENCH_MATERIALS__;
  React.useEffect(() => {
    if (!target || !host?.pendingUseIn) return;
    let active = true, request = 0;
    async function refresh() {
      const current = ++request;
      try {
        const intent = await host.pendingUseIn();
        if (active && current === request) setPending(intent?.target === target ? intent : null);
      } catch { if (active && current === request) setPending(null); }
    }
    void refresh();
    window.addEventListener('deepchat-workbench-use-in', refresh);
    return () => { active = false; window.removeEventListener('deepchat-workbench-use-in', refresh); };
  }, [host, target]);
  async function clear(id) {
    await host.clearUseIn({ id });
    setPending(item => item?.id === id ? null : item);
  }
  return { pending, clear };
}

export function HandoffNotice({ pending, busy, onCancel, children }) {
  return <section className="drw-handoff-notice" aria-label="来自资料库的选择">
    <div><strong>已选 {pending.items.length} 份资料</strong><button type="button" disabled={busy} onClick={onCancel}>取消带入</button></div>
    {children}
    <ul>{pending.items.map(item => <li key={materialSelectionKey(item)} title={materialSourceLocation(item)}>{item.title || item.name}</li>)}</ul>
  </section>;
}

function ReferenceSource({ item }) {
  const path = materialSourceLocation(item), link = teamGitMaterialLink(item);
  const representation = REPRESENTATION_LABELS[item.representation] ||
    (item.availability === 'metadata' ? '题录' : item.availability === 'text' ? '正文' : '原文件');
  return <small className="drw-file-reference-source">
    {MATERIAL_SOURCE_LABELS[item.source] || item.source} · {representation}
    {path ? <> · {link ? <a href={link} target="_blank" rel="noopener noreferrer">{path}</a> : path}</> : null}
  </small>;
}

function SlideCitations({ item, onUpdate, disabled, useUpdateGuard }) {
  const page = item.preview.page || 1;
  const references = item.references || [];
  const saved = item.slideCitations?.[page] || [];
  const [draft, setDraft] = React.useState(null), [busy, setBusy] = React.useState(false), [status, setStatus] = React.useState('');
  const chosen = (draft || saved).filter(id => references.some(reference => reference.id === id));
  useUpdateGuard('citations-' + item.id + '-' + page, !!draft, busy);
  async function save() {
    setBusy(true); setStatus('');
    try {
      const { item: updated } = await post(fileRoute(item) + '/citations', { revision: item.revision, slide: page, referenceIds: chosen });
      onUpdate(updated); setDraft(null); setStatus('已保存本页引用');
    } catch (error) { setStatus(error.message); }
    finally { setBusy(false); }
  }
  return references.length ? <details className="drw-file-citations">
    <summary>第 {page} 页引用（{saved.length}）</summary>
    <ul>{references.map(reference => <li key={reference.id}><label>
      <input type="checkbox" checked={chosen.includes(reference.id)} disabled={disabled || busy}
        onChange={event => setDraft(event.target.checked ? [...chosen, reference.id] : chosen.filter(id => id !== reference.id))} />
      <span>{reference.label || reference.name}</span>
    </label><ReferenceSource item={reference} /></li>)}</ul>
    <button type="button" onClick={() => void save()} disabled={disabled || busy || !draft}>保存本页引用</button>
    {status ? <p role="status">{status}</p> : null}
  </details> : null;
}

function FileReferences({ item, onUpdate, useUpdateGuard, disabled }) {
  const [sources] = React.useState(() => createMaterialSources('reference'));
  const [selected, setSelected] = React.useState([]), [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(''), [notice, setNotice] = React.useState('');
  const active = React.useRef(null);
  const references = item.references || [];
  useUpdateGuard('file-references-' + item.id, !!selected.length, busy);
  React.useEffect(() => () => active.current?.abort(), []);
  async function change(referenceId) {
    if (active.current) return;
    const operation = new AbortController();
    active.current = operation;
    setBusy(true); setNotice(''); setError('');
    const referenceRevision = item.referenceRevision || 0;
    const route = fileRoute(item) + '/references';
    try {
      let result;
      if (referenceId) {
        result = await request(route + '/remove', { method: 'POST', signal: operation.signal, body: JSON.stringify({ referenceId, referenceRevision }) });
      } else {
        const form = new FormData();
        form.set('referenceRevision', String(referenceRevision));
        await appendMaterialReferences(form, selected, operation.signal);
        result = await request(route, { method: 'POST', signal: operation.signal, body: form });
      }
      if (operation.signal.aborted) return;
      onUpdate(result.item);
      if (!referenceId) setSelected([]);
      setNotice(referenceId ? '已移除参考资料' : '已添加参考资料');
    } catch (failure) {
      if (operation.signal.aborted) return;
      setError(failure.message);
      if (failure.code === 'CONFLICT') {
        try { onUpdate((await request(fileRoute(item), { signal: operation.signal })).item); }
        catch { /* Keep the original conflict visible. */ }
      }
    } finally {
      if (active.current === operation) active.current = null;
      if (!operation.signal.aborted) setBusy(false);
    }
  }
  return <section className="drw-file-editor-references" aria-label="工作副本参考资料">
    <MaterialPicker id={'drw-office-references-' + item.id} label="添加参考资料" sources={sources} selected={selected}
      onChange={setSelected} multiple disabled={disabled || busy || references.length >= 10} max={10 - references.length} />
    {selected.length ? <button type="button" onClick={() => void change()} disabled={disabled || busy}>加入工作副本</button> : null}
    {references.length ? <details>
      <summary>本次参考资料（{references.length}）</summary>
      <ul>{references.map(record => <li key={record.id}>
        <div><strong>{record.label || record.name}</strong><ReferenceSource item={record} /></div>
        <button type="button" aria-label={'移除 ' + (record.label || record.name)} disabled={disabled || busy} onClick={() => void change(record.id)}>移除</button>
      </li>)}</ul>
    </details> : null}
    {error ? <p role="alert">{error}</p> : null}
    {notice ? <p role="status">{notice}</p> : null}
    {item.app === 'ppt' ? <SlideCitations key={item.preview.page || 1} item={item} onUpdate={onUpdate} disabled={disabled || busy} useUpdateGuard={useUpdateGuard} /> : null}
  </section>;
}

export function FileWorkspace(props) {
  const { panel, runtime, SessionProvider } = props;
  const documents = panel.kind === 'documents';
  const presentations = panel.purpose === 'group-meeting';
  const competition = panel.purpose?.startsWith('competition-');
  const legacy = !documents && !panel.purpose;
  const [purpose, setPurpose] = React.useState(panel.purpose || null);
  const [choosing, setChoosing] = React.useState(false);
  const [allRecent, setAllRecent] = React.useState(false);
  const [items, setItems] = React.useState([]), [selected, setSelected] = React.useState(null);
  const documentType = DOCUMENT_TYPES.find(type => type.purpose === purpose);
  const kind = documentType?.kind || panel.kind;
  const groupMeeting = purpose === 'group-meeting';
  const draftKey = (purpose || kind) + '.draft';
  const [draft, setDraft] = React.useState(() => documents ? '' : stored(draftKey));
  const [busy, setBusy] = React.useState(false), [error, setError] = React.useState(''), [notice, setNotice] = React.useState('');
  const [reference, setReference] = React.useState(null), [chatError, setChatError] = React.useState('');
  const [chatAttempt, setChatAttempt] = React.useState(0);
  const [history, setHistory] = React.useState(false), [zoom, setZoom] = React.useState(90), [loading, setLoading] = React.useState(true), [drag, setDrag] = React.useState(false);
  const [localFile, setLocalFile] = React.useState(null);
  const [templates, setTemplates] = React.useState([]), [materials, setMaterials] = React.useState([]);
  const handoff = useMaterialHandoff(documents ? 'existing-document' : presentations ? 'group-meeting' : null);
  const templateExtensions = ACCEPT[kind] || ACCEPT.proposal;
  const templateSources = React.useMemo(() => createMaterialSources('template', templateExtensions.split(','), groupMeeting ? TEAM_TEMPLATES : []), [templateExtensions, groupMeeting]);
  const [referenceSources] = React.useState(() => createMaterialSources('reference'));
  const uploadRef = React.useRef(null), recentRef = React.useRef(null), mounted = React.useRef(true), generation = React.useRef(0), selectedRef = React.useRef(null), autoRevision = React.useRef('');
  const importing = React.useRef(null);
  const pendingDraft = React.useRef(null);
  const appliedHandoff = React.useRef(null);
  selectedRef.current = selected;
  props.useUpdateGuard('file-page-' + props.conversationKey, !selected && !!(draft.trim() || localFile || templates.length || materials.length), busy);
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; generation.current++; importing.current?.abort(); }; }, []);
  React.useEffect(() => {
    if (!handoff.pending || busy || appliedHandoff.current === handoff.pending.id) return;
    appliedHandoff.current = handoff.pending.id;
    if (selected) home();
    if (presentations && !groupMeeting) choosePurpose('group-meeting', 'slides');
    if (presentations) {
      const incoming = createHandoffMaterials(handoff.pending);
      const incomingKeys = new Set(incoming.map(materialSelectionKey));
      setMaterials(current => [...incoming, ...current.filter(item =>
        !item.sourceAdapter.handoffId && !incomingKeys.has(materialSelectionKey(item)))].slice(0, 10));
    }
  }, [handoff.pending?.id, busy]);
  function update(item) {
    if (!mounted.current) return;
    setSelected(current => current?.id === item.id && current.revision <= item.revision ? item : current);
    setItems(current => current.some(existing => existing.id === item.id && existing.revision > item.revision) ? current :
      [item, ...current.filter(value => value.id !== item.id)].sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)));
  }
  async function show(item, seed = null) {
    const operation = ++generation.current;
    setError(''); setNotice(''); setHistory(false); setSelected(item); setBusy(true);
    pendingDraft.current = seed;
    setChatAttempt(value => value + 1);
    if (legacy) remember(item.kind + '.selected', item.id);
    try {
      const bound = await runtime.ensureSession(item);
      if (!mounted.current || generation.current !== operation) return;
      update(bound);
      if (bound.preview.status === 'empty') await refresh(bound, 1);
    } catch (failure) { if (mounted.current && generation.current === operation) setError(failure.message); }
    finally { if (mounted.current && generation.current === operation) setBusy(false); }
  }
  React.useEffect(() => {
    let active = true;
    const kinds = documents ? DOCUMENT_KINDS : [panel.kind];
    Promise.allSettled(kinds.map(value => request('?kind=' + value))).then(results => {
      if (!active) return;
      const available = results.flatMap(result => result.status === 'fulfilled' ? result.value.items : []);
      const problem = results.find(result => result.status === 'rejected');
      if (problem) setError(problem.reason.message);
      setItems(current => [...new Map([...available, ...current].map(item => [item.id, item])).values()]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      setLoading(false);
      if (!legacy) return;
      const id = stored(panel.kind + '.selected'), item = available.find(value => value.id === id);
      if (item) void show(item, { text: stored(panel.kind + '.draft'), key: panel.kind + '.draft' });
    });
    return () => { active = false; };
  }, [panel.kind, documents, legacy]);
  React.useEffect(() => {
    setReference(null); setChatError('');
    if (!selected?.sessionId) return;
    const controller = new AbortController(); let held;
    const seed = pendingDraft.current;
    runtime.retain(selected, controller.signal).then(value => {
      if (controller.signal.aborted) { value.release(); return; }
      held = value;
      if (seed && pendingDraft.current === seed) {
        if (runtime.seed(value, seed.text)) { setDraft(''); remember(seed.key, ''); }
        pendingDraft.current = null;
      }
      setReference(value);
    }).catch(failure => { if (!controller.signal.aborted) setChatError(failure.message); });
    return () => { controller.abort(); held?.release(); };
  }, [selected?.id, selected?.sessionId, chatAttempt]);
  React.useEffect(() => {
    if (!selected?.id) return;
    let active = true, timer;
    const poll = async () => {
      try {
        const data = await request('/' + selected.id);
        if (active) {
          update(data.item);
          const saved = data.item.events.filter(event => event.type === 'saved').at(-1)?.at;
          const key = saved ? data.item.id + saved : '';
          if (key && key !== autoRevision.current && data.item.preview.status !== 'running') {
            autoRevision.current = key; await refresh(data.item, data.item.preview.page || 1);
          }
        }
      } catch (failure) { if (active) setError(failure.message); }
      if (active) timer = setTimeout(poll, 2000);
    };
    timer = setTimeout(poll, 1200);
    return () => { active = false; clearTimeout(timer); };
  }, [selected?.id]);
  function validOffice(file, fileKind) {
    const extension = '.' + file.name.split('.').at(-1).toLowerCase();
    if (!ACCEPT[fileKind].split(',').includes(extension)) { setError('请上传 ' + TYPES[fileKind] + '；旧版文件请先在 WPS 中另存为新版格式'); return false; }
    if (!file.size || file.size > 80 * 1024 * 1024) { setError('请选择非空文件，单个文件不能超过 80 MiB'); return false; }
    return true;
  }
  function choosePurpose(next, nextKind) {
    setPurpose(next);
    setChoosing(false);
    setTemplates([]); setMaterials([]); setLocalFile(null);
    setDraft(stored((next || nextKind) + '.draft'));
    setError(''); setNotice('');
  }
  function chooseLocal(file) {
    const fileKind = selected?.kind || kind;
    if (!file || busy || !validOffice(file, fileKind)) return;
    if (!selected) {
      if (groupMeeting) choosePurpose(null, 'slides');
      setError(''); setLocalFile(file); setTemplates([]);
    } else void upload(file, null, [], {
      kind: fileKind,
      purpose: selected.purpose === 'group-meeting' ? null : selected.purpose,
    });
  }
  async function upload(file, template, references = [], options = { kind, purpose, seed: { text: draft, key: draftKey } }) {
    if (busy || importing.current || (!file && !template)) return;
    const controller = new AbortController();
    importing.current = controller;
    const operation = ++generation.current; setBusy(true); setError(''); setNotice('正在上传并保留原件…');
    try {
      let data;
      if (template || references.length || options.purpose) {
        setNotice('正在读取所选文件和参考资料…');
        const hostMaterials = await loadHostMaterials(template ? [template, ...references] : references, controller.signal);
        const form = new FormData();
        if (template) {
          const result = await readSelectedMaterial(template, controller.signal, hostMaterials);
          controller.signal.throwIfAborted();
          file = new File([result.bytes], result.name);
          if (!validOffice(file, options.kind)) return;
          form.set('templateSource', template.source);
          form.set('templateInfo', JSON.stringify(materialReferenceInfo(template, result.name)));
        }
        form.set('file', file);
        if (options.purpose) form.set('purpose', options.purpose);
        await appendMaterialReferences(form, references, controller.signal, hostMaterials);
        // fetch must supply its generated multipart boundary.
        data = await request('/start?kind=' + options.kind, { method: 'POST', body: form, signal: controller.signal });
      } else {
        data = await request('/upload?kind=' + options.kind + '&name=' + encodeURIComponent(file.name), { method: 'POST', body: file, signal: controller.signal, headers: { 'content-type': 'application/octet-stream' } });
      }
      if (mounted.current && operation === generation.current) {
        if (groupMeeting && handoff.pending) await clearHandoff(handoff.pending.id);
        setLocalFile(null); setTemplates([]); setMaterials([]);
        await show(data.item, options.seed);
      }
    } catch (failure) {
      if (mounted.current && operation === generation.current) setError(failure.message);
    } finally {
      if (importing.current === controller) importing.current = null;
      if (mounted.current && operation === generation.current) { setNotice(''); setBusy(false); }
    }
  }
  async function clearHandoff(id) {
    try { await handoff.clear(id); return true; }
    catch (failure) { if (mounted.current) setError(failure.message); return false; }
  }
  async function cancelHandoff() {
    if (!handoff.pending) return;
    if (await clearHandoff(handoff.pending.id)) setMaterials(current => current.filter(item => !item.sourceAdapter.handoffId));
  }
  async function openRecent(item) {
    const pending = documents && handoff.pending;
    if (!pending) return show(item, legacy ? { text: draft, key: draftKey } : null);
    if (busy || importing.current) return;
    const operation = new AbortController();
    importing.current = operation;
    setBusy(true); setError('');
    try {
      const route = fileRoute(item), form = new FormData();
      const [current] = await Promise.all([
        request(route, { signal: operation.signal }),
        appendMaterialReferences(form, createHandoffMaterials(pending), operation.signal),
      ]);
      form.set('referenceRevision', String(current.item.referenceRevision || 0));
      const result = await request(route + '/references', { method: 'POST', signal: operation.signal, body: form });
      if (operation.signal.aborted) return;
      await clearHandoff(pending.id);
      if (!operation.signal.aborted) await show(result.item);
    } catch (failure) {
      if (!operation.signal.aborted) setError(failure.message);
    } finally {
      if (importing.current === operation) importing.current = null;
      if (!operation.signal.aborted) setBusy(false);
    }
  }
  async function refresh(item = selectedRef.current, page = item?.preview.page || 1) {
    if (!item) return;
    try { const data = await post(fileRoute(item) + '/preview', { page }); update(data.item); }
    catch (failure) { if (mounted.current) setError(failure.message); }
  }
  async function action(name) {
    const item = selectedRef.current; if (!item || busy) return;
    setBusy(true); setError('');
    try {
      const data = await post(fileRoute(item) + '/' + name); update(data.item);
      if (name === 'save') {
        const response = await fetch(API + fileRoute(item) + '/download', { credentials: 'same-origin' });
        if (!response.ok) throw Error('下载失败，请重试');
        const url = URL.createObjectURL(await response.blob()), anchor = document.createElement('a');
        anchor.href = url; anchor.download = item.name; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 30000);
        setNotice('工作副本已保存并开始下载');
      }
    } catch (failure) { if (mounted.current) setError(failure.message); }
    finally { if (mounted.current) setBusy(false); }
  }
  function home() {
    generation.current++;
    if (legacy) remember(panel.kind + '.selected', '');
    setSelected(null); setReference(null);
    choosePurpose(panel.purpose || null, panel.kind);
  }
  function dropped(event) {
    event.preventDefault(); setDrag(false);
    if (event.dataTransfer.files.length !== 1) { setError('每次先选择一份要修改的文件'); return; }
    chooseLocal(event.dataTransfer.files[0]);
  }
  const FileIcon = (selected?.kind || kind) === 'slides' ? IconPresentation : IconFileText;
  const preview = selected?.preview;
  const recent = competition ? items.filter(item => item.purpose === panel.purpose) : items;
  const showForm = !documents || !!documentType;
  const recentTitle = documents ? '最近文档' : panel.kind === 'slides' ? '最近 PPT' : '最近文档';
  const templateLabel = groupMeeting ? '选择团队 PPT 母版' : kind === 'slides' ? '从资料库选择 PPT 模板' : '从资料库选择 Word 模板';
  function showRecent() {
    setAllRecent(true);
    recentRef.current?.scrollIntoView({ block: 'nearest' });
    recentRef.current?.focus({ preventScroll: true });
  }
  return <section className="drw-file-workspace" aria-label={panel.title + '文件工作区'}>
    <input ref={uploadRef} type="file" accept={ACCEPT[selected?.kind] || templateExtensions} hidden aria-label="上传文件或模板" onChange={event => { const file = event.target.files?.[0]; event.target.value = ''; chooseLocal(file); }} />
    <header className="drw-file-page-header"><h1>{panel.title}</h1><div>
      {selected ? <button type="button" onClick={home} disabled={busy}><IconArrowLeft size={17} />返回文件</button> :
        props.onBack ? <button type="button" onClick={props.onBack} disabled={busy}><IconArrowLeft size={17} />{props.backLabel}</button> : null}
      <button type="button" onClick={props.onReturnChat}>返回聊天</button>
    </div></header>
    {error ? <div role="alert" className="drw-file-banner is-error">{error}<button type="button" aria-label="关闭错误提示" onClick={() => setError('')}><IconX size={17} /></button></div> : null}
    {notice ? <div role="status" className="drw-file-banner">{notice}</div> : null}
    {selected?.readOnly ? <div role="alert" className="drw-file-banner is-error"><span>工作副本只读或被其他 Office / WPS 窗口占用。关闭占用窗口后刷新预览，或下载副本重新上传。</span><a href={API + fileRoute(selected) + '/download'} download={selected.name}>下载已保存副本</a></div> : null}
    {!selected ? <main className="drw-file-entry">
      {handoff.pending ? <HandoffNotice pending={presentations ? { ...handoff.pending, items: materials.filter(item => item.sourceAdapter.handoffId === handoff.pending.id) } : handoff.pending} busy={busy} onCancel={() => void cancelHandoff()}>
        {documents ? <p>从下面打开一个已有文档，将所选资料加入该文档。</p> : null}
      </HandoffNotice> : null}
      {documents && !documentType ? <section className="drw-file-document-start" aria-label="新建文档">
        <button type="button" className="drw-file-primary" aria-expanded={choosing} aria-controls="drw-document-types" onClick={() => setChoosing(value => !value)} disabled={!!handoff.pending}><IconPlus size={18} />新建文档</button>
        {choosing ? <div className="drw-file-choices" id="drw-document-types" role="group" aria-label="文档类型">
          {DOCUMENT_TYPES.map(type => <button type="button" key={type.purpose} onClick={() => choosePurpose(type.purpose, type.kind)}>{type.label}</button>)}
        </div> : null}
      </section> : null}
      {showForm ? <section className={'drw-file-start-card' + (groupMeeting ? ' drw-file-group' : '')}>
        {groupMeeting ? <h2>组会汇报</h2> : documentType ? <div className="drw-file-section-heading">
          <h2>{documentType.label}</h2><button type="button" onClick={() => { choosePurpose(null, panel.kind); setChoosing(true); }} disabled={busy}>更换文档类型</button>
        </div> : presentations ? <h2>从 PPT 文件开始</h2> : null}
        <div className="drw-file-materials">
          {templateSources.length ? <MaterialPicker key={draftKey + '.template'} id={'drw-' + kind + '-templates'} label={templateLabel} sources={templateSources} selected={templates} onChange={value => { setTemplates(value); if (value.length) setLocalFile(null); }} disabled={busy} empty={groupMeeting ? '当前可访问的团队资料中没有 PPT 母版。' : undefined} /> : groupMeeting ? <p className="drw-file-muted">当前桌面资料库不可用。</p> : null}
          <MaterialPicker key={draftKey + '.references'} id={'drw-' + kind + '-references'} label="添加参考资料" sources={referenceSources} selected={materials} onChange={setMaterials} disabled={busy} multiple />
        </div>
        {!groupMeeting ? <button type="button" className={'drw-file-drop' + (drag ? ' is-dragging' : '')} disabled={busy} onClick={() => uploadRef.current?.click()} onDragOver={event => { event.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={dropped}>
          <IconUpload size={19} stroke={1.6} /><strong>上传文件或模板</strong><span>{TYPES[kind]}</span>
        </button> : null}
        {localFile ? <ul className="drw-material-selected" aria-label="已选本地文件"><li><span>{localFile.name}</span><button type="button" aria-label={'移除 ' + localFile.name} disabled={busy} onClick={() => setLocalFile(null)}>×</button></li></ul> : null}
        <div className="drw-file-entry-composer">
          <textarea aria-label={groupMeeting ? '补充组会要求' : '描述文件修改要求'} maxLength={12000} placeholder={groupMeeting ? '补充组会要求（可选）' : '描述需要修改或补充的内容（可选）'} value={draft} onChange={event => { setDraft(event.target.value); remember(draftKey, event.target.value); }} />
          <div><button className="drw-file-primary drw-file-start" type="button" disabled={busy || (!localFile && !templates.length)} onClick={() => void upload(localFile, templates[0], materials)}>{groupMeeting ? '创建组会 PPT' : '打开工作副本'}</button></div>
        </div>
      </section> : null}
      {presentations ? <nav className="drw-file-alternatives" aria-label="其他 PPT 操作">
        {groupMeeting ? <><button type="button" onClick={() => choosePurpose(null, 'slides')} disabled={busy || !!handoff.pending}>选用其他 PPT 模板</button><button type="button" onClick={() => uploadRef.current?.click()} disabled={busy || !!handoff.pending}>本地上传</button></> :
          <button type="button" onClick={() => choosePurpose('group-meeting', 'slides')} disabled={busy}>返回组会汇报</button>}
        <button type="button" onClick={showRecent} disabled={busy}>打开已有文件</button>
      </nav> : null}
      <section className="drw-file-recent" aria-label={recentTitle} ref={recentRef} tabIndex={-1}>
        <h2>{recentTitle}</h2>
        {loading ? <p role="status" className="drw-file-muted">正在读取本地文件…</p> : !recent.length ? <p className="drw-file-muted">{documents ? '暂无最近文档。可新建文档。' : panel.kind === 'slides' ? '暂无最近 PPT。' : '暂无最近文档。'}</p> : (allRecent ? recent : recent.slice(0, 8)).map(item => <button type="button" key={item.id} disabled={busy || (presentations && !!handoff.pending)} onClick={() => void openRecent(item)}>
          <FileIcon size={21} /><strong>{item.name}</strong><span>{PURPOSE_LABELS[item.purpose] || KIND_LABELS[item.kind]} · {readableDate(item.updatedAt)}</span>
        </button>)}
        {recent.length > 8 ? <button type="button" aria-expanded={allRecent} onClick={() => setAllRecent(value => !value)}>{allRecent ? '收起文件' : '查看全部文件'}</button> : null}
      </section>
      {props.children}
    </main> : <main className="drw-file-working">
      <div className="drw-file-toolbar"><div className="drw-file-identity"><FileIcon size={30} /><div><strong>{selected.name}</strong><span title={selected.path}>工作副本 · {selected.path}</span></div></div><div className="drw-file-actions"><button type="button" onClick={() => uploadRef.current?.click()} disabled={busy}>上传另一份</button><button type="button" onClick={() => void action('open')} disabled={busy || !selected.officeAvailable}><IconExternalLink size={17} />在 WPS / Office 中打开</button><button className="drw-file-primary" type="button" onClick={() => void action('save')} disabled={busy || !selected.officeAvailable}><IconDownload size={17} />保存并下载</button></div></div>
      <div className="drw-file-columns"><section className="drw-file-preview" aria-label="文档预览">
        <div className="drw-file-preview-canvas">{preview?.revision > 0 ? <img key={selected.id} src={API + fileRoute(selected) + '/image?v=' + preview.revision} alt={selected.name + '第' + preview.page + '页预览'} style={{ width: zoom + '%' }} /> : <div className="drw-file-preview-empty"><FileIcon size={42} stroke={1.4} /><strong>{preview?.status === 'running' ? '正在生成页面预览…' : '还没有页面预览'}</strong><p>{preview?.error || '预览使用本机 Office / WPS 的实际排版。'}</p>{preview?.status !== 'running' ? <button type="button" onClick={() => void refresh()}>生成预览</button> : null}</div>}</div>
        {preview?.error && preview.revision > 0 ? <p role="alert" className="drw-file-preview-error">{preview.error}</p> : null}
        <footer><button type="button" onClick={() => void refresh()} disabled={preview?.status === 'running'}><IconRefresh size={17} />{preview?.status === 'running' ? '预览生成中…' : '刷新预览'}</button><div><button type="button" aria-label="上一页" disabled={(preview?.page || 1) <= 1 || preview?.status === 'running'} onClick={() => void refresh(selected, preview.page - 1)}><IconChevronLeft size={17} /></button><span>第 {preview?.page || 1}{preview?.total ? ' / ' + preview.total : ''} 页</span><button type="button" aria-label="下一页" disabled={preview?.status === 'running' || !!preview?.total && preview.page >= preview.total} onClick={() => void refresh(selected, (preview?.page || 1) + 1)}><IconChevronRight size={17} /></button></div><select aria-label="预览缩放" value={zoom} onChange={event => setZoom(Number(event.target.value))}><option value={70}>70%</option><option value={90}>90%</option><option value={100}>100%</option></select></footer>
      </section><section className="drw-file-conversation" aria-label="与 AI 一起修改" inert={busy || undefined} aria-busy={busy || undefined}><header><h2>与 AI 一起修改</h2>
        {selected.templateSource ? <p>{MATERIAL_SOURCE_LABELS[selected.templateSource]}模板 · {selected.templateMaterial?.label || selected.originalName}</p> : null}
        {selected.templateMaterial ? <ReferenceSource item={selected.templateMaterial} /> : null}
      </header>
        <FileReferences key={selected.id} item={selected} onUpdate={update} useUpdateGuard={props.useUpdateGuard} disabled={busy} />
        {chatError ? <div role="alert" className="drw-file-chat-empty"><p>无法打开修改会话：{chatError}</p><button type="button" onClick={() => void show(selected, pendingDraft.current)}>重试会话</button></div> : reference && SessionProvider ? <SessionProvider session={reference}>{props.renderSlot(props.conversationKey, {})}</SessionProvider> : <div className="drw-file-chat-empty"><p>{error ? '文件已经保存；修复上述问题后可继续。' : '正在连接 DSH 修改会话…'}</p>{error ? <button type="button" onClick={() => void show(selected, pendingDraft.current)}>重试连接</button> : null}</div>}
      </section></div>
      <div className="drw-file-status"><span>{selected.events.filter(event => ['saved', 'edited', 'uploaded'].includes(event.type)).at(-1)?.message}</span><button type="button" aria-expanded={history} onClick={() => setHistory(value => !value)}><IconHistory size={16} />文件记录</button><a href={API + fileRoute(selected) + '/original'} download={selected.originalName}>下载上传原件</a></div>
      {history ? <section className="drw-file-history" aria-label="文件记录"><header><strong>文件记录</strong><button type="button" aria-label="关闭文件记录" onClick={() => setHistory(false)}><IconX size={17} /></button></header>{[...selected.events].reverse().map((event, index) => <p key={index} className={event.type === 'error' ? 'is-error' : ''}><time>{readableDate(event.at)}</time>{event.message}</p>)}</section> : null}
    </main>}
  </section>;
}
