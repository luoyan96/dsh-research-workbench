import * as React from 'react';
import { IconBooks, IconSearch, IconStar, IconDownload, IconX, IconChevronLeft, IconChevronRight, IconRefresh } from '@tabler/icons-react';
import css from './literature-client.css';
import { canRefreshRecommendations, hasRecommendationProvider, loadRecommendations } from './literature-recommendations.js';
import { createTeamLiteratureSource, materialSelectionKey, materialSourceLocation, teamGitMaterialLink, TeamGitReadHelp } from './material-picker.jsx';
export { css as literatureCss, IconBooks as LiteratureIcon };
const BASE='/research-workbench/literature';
async function api(route,body,signal) {
  const response=await fetch(BASE+route,{credentials:'same-origin',signal,...(body===undefined?{}:{method:'POST',headers:{'content-type':'application/json','x-research-workbench-literature':'1'},body:JSON.stringify(body)})});
  const value=await response.json();if(!response.ok || !value.ok)throw Error(value.error||'文献服务暂不可用');return value;
}
const date=value=>value?value.slice(0,10):'日期未提供';
const queryPath=(query,start,sort)=>'/search?'+new URLSearchParams({q:query,start:String(start),sort});
const LITERATURE_TABS = [
  ['recommendations', '助理推荐'],
  ['search', '搜索文献'],
  ['favorites', '我的收藏'],
  ['team', '团队论文'],
];
const RECOMMENDATION_LABELS = { personal: '个人助理推荐', team: '团队推荐' };
const RECOMMENDATION_FAILURES = {
  model_unavailable: '论文推荐暂时无法分析研究方向，请稍后重试。',
  search_unavailable: 'arXiv 搜索暂不可用，请稍后重试。',
  refresh_unsupported: '当前服务暂不支持搜索新推荐。',
  refresh_busy: '已有推荐搜索在进行，请稍后重试。',
};

function useRecommendationFeed(active) {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState('read');
  const [failure, setFailure] = React.useState('');
  const pending = React.useRef(null);
  const cancel = React.useCallback(() => {
    pending.current?.controller.abort();
    pending.current = null;
  }, []);
  const load = React.useCallback(async (refresh = false) => {
    if (pending.current?.refresh) return;
    cancel();
    const controller = new AbortController();
    pending.current = { controller, refresh };
    setLoading(refresh ? 'refresh' : 'read');
    setFailure('');
    const fallback = refresh ? '刷新推荐失败，请重试。' : '暂时无法读取助理推荐，请重试。';
    try {
      const next = await loadRecommendations({ refresh, signal: controller.signal });
      if (controller.signal.aborted) return;
      setData(next);
      if (next.source === 'unavailable') setFailure(RECOMMENDATION_FAILURES[next.reason] || fallback);
    } catch {
      if (!controller.signal.aborted) setFailure(fallback);
    } finally {
      if (!controller.signal.aborted) {
        pending.current = null;
        setLoading(null);
      }
    }
  }, [cancel]);
  React.useEffect(() => cancel, [cancel]);
  React.useEffect(() => {
    const reset = () => {
      cancel();
      setData(null);
      setFailure('');
      if (active) void load();
      else setLoading(null);
    };
    window.addEventListener('dsh-workbench-literature-reset', reset);
    if (active) void load();
    return () => window.removeEventListener('dsh-workbench-literature-reset', reset);
  }, [active, cancel, load]);
  return { data, loading, failure, load };
}

function RecommendationControls({ feed, resolving, onSearch }) {
  const { data, loading, failure, load } = feed;
  const hasProvider = hasRecommendationProvider();
  const canRefresh = canRefreshRecommendations();
  const hasPapers = !!data?.items.length;
  const staleMessage = data?.stale && !loading
    ? RECOMMENDATION_FAILURES[data.reason] || '推荐尚未更新。' : '';
  const warning = failure || staleMessage;
  let emptyMessage = '还没有收到助理推荐的论文。';
  if (hasProvider && data?.source === 'none') {
    emptyMessage = '暂无可用的研究方向。请在 DeepChat 的「我的 → 个人资料 → 我的研究方向」中设置方向，再刷新推荐。';
  } else if (data?.updatedAt) {
    emptyMessage = data.stale ? '上次搜索未找到与研究方向匹配的论文。' : '本次搜索未找到与研究方向匹配的论文。';
  } else if (canRefresh && data?.directions.length) {
    emptyMessage = '点击「刷新推荐」，按研究方向搜索论文。';
  }
  return <>
    {hasProvider ? <div className="drw-literature-recommendation-controls">
      <div>
        {data?.directions.length ? <p>{data.directions.join(' · ')}</p> : null}
        {data?.updatedAt ? <time dateTime={data.updatedAt}>{date(data.updatedAt)} 更新</time> : null}
      </div>
      <button type="button" onClick={() => void load(true)} disabled={loading || resolving}><IconRefresh size={16} aria-hidden="true"/>刷新推荐</button>
    </div> : null}
    {loading ? <p role="status" className="drw-literature-notice">{loading === 'refresh' && canRefresh ? '正在按研究方向搜索论文…' : '正在读取助理推荐…'}</p> : null}
    {resolving ? <p role="status" className="drw-literature-notice">正在核对 arXiv 文献…</p> : null}
    {warning ? <p role={hasPapers ? 'status' : 'alert'} className="drw-extension-warning">{warning}{hasPapers ? ' 当前显示上次保存的推荐。' : ''}</p> : null}
    {!loading && !hasPapers ? <div className="drw-extension-empty">
      {!failure ? <p>{emptyMessage}</p> : null}
      <button type="button" onClick={onSearch}><IconSearch size={16} aria-hidden="true"/>搜索文献</button>
    </div> : null}
  </>;
}

function PaperCard({ paper, sourceLabel, checked, onSelect, saved, saving, disabled, onOpen, onFavorite, onBibtex }) {
  return <article className={'drw-literature-card' + (onSelect ? '' : ' drw-literature-recommendation-card')}>
    {onSelect ? <input type="checkbox" aria-label={'选择 '+paper.title} checked={checked} onChange={event => onSelect(event.target.checked)}/> : null}
    <div>
      <div className="drw-literature-meta"><span>arXiv:{paper.id}</span><span>{date(paper.published)}</span>{paper.primaryClass ? <span>{paper.primaryClass}</span> : null}{sourceLabel ? <span className="drw-literature-recommendation-source">{sourceLabel}</span> : null}</div>
      <h2>{paper.title}</h2>
      <p className="drw-literature-authors">{paper.authors.slice(0,12).join(', ')}{paper.authors.length>12?' 等 '+paper.authors.length+' 位作者':''}</p>
      {sourceLabel && paper.reason ? <p className="drw-literature-recommendation-reason">{paper.reason}</p> : null}
      <details className="drw-literature-abstract"><summary>摘要</summary><p>{paper.summary || '暂无摘要'}</p></details>
      <div className="drw-literature-card-actions">
        <button type="button" className="drw-extension-primary" disabled={disabled} onClick={onOpen}>阅读 PDF</button>
        <button type="button" disabled={disabled || !!saving} aria-label={(saved?'取消收藏 ':'收藏 ')+paper.title} aria-pressed={saved} onClick={onFavorite}><IconStar size={16} fill={saved?'currentColor':'none'}/>{saving===paper.id?'保存中…':saved?'已收藏':'收藏'}</button>
        <button type="button" disabled={disabled} onClick={onBibtex}>BibTeX</button>
        <a href={paper.url} target="_blank" rel="noopener noreferrer">arXiv 原文</a>
      </div>
    </div>
  </article>;
}
function ReadingNote({paper,dirtyRef,useUpdateGuard}) {
  const [saved,setSaved]=React.useState(null);
  const [draft,setDraft]=React.useState('');
  const [status,setStatus]=React.useState('');
  const [error,setError]=React.useState('');
  const [loading,setLoading]=React.useState(true);
  const [saving,setSaving]=React.useState(false);
  const [retry,setRetry]=React.useState(0);
  dirtyRef.current=draft.trim()!==(saved?.content || '') || saving;
  useUpdateGuard?.('literature-note-'+paper.id,dirtyRef.current,saving);
  React.useEffect(()=>{
    let active=true;
    setLoading(true);setError('');
    void api('/note?id='+encodeURIComponent(paper.id)).then(data=>{
      if(active){setSaved(data.note);setDraft(data.note?.content || '');}
    }).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});
    return()=>{active=false;dirtyRef.current=false;};
  },[paper.id,retry]);
  async function save(event) {
    event.preventDefault();setSaving(true);setError('');setStatus('');
    try {
      const result=await api('/note',{id:paper.id,content:draft,revision:saved?.revision ?? null});
      setSaved(result.note);setDraft(result.note?.content || '');setStatus(result.note?'笔记已保存，可在科研工作台添加为参考资料。':'已删除阅读笔记。');
    } catch(e){setError(e.message);}
    finally{setSaving(false);}
  }
  return <details className="drw-literature-text drw-literature-note">
    <summary>阅读笔记{saved?' · 已保存':''}</summary>
    <form onSubmit={save}>
      <label>我的阅读笔记<textarea value={draft} onChange={event=>setDraft(event.target.value)} disabled={loading||saving} rows={4} maxLength={16000}/></label>
      <button type="submit" disabled={loading||saving||!dirtyRef.current}>{saving?'正在保存…':'保存笔记'}</button>
      {loading?<p role="status">正在读取笔记…</p>:null}
      {status?<p role="status">{status}</p>:null}
      {error?<p role="alert">{error} <button type="button" disabled={loading||saving} onClick={()=>{if(!dirtyRef.current || window.confirm('重新读取会丢弃未保存笔记，继续？'))setRetry(value=>value+1);}}>重新读取</button></p>:null}
    </form>
  </details>;
}
function PdfReader({paper,onClose,useUpdateGuard,material}) {
  const [status,setStatus]=React.useState('正在获取 PDF…'),[error,setError]=React.useState(''),[doc,setDoc]=React.useState(null),[page,setPage]=React.useState(1),[zoom,setZoom]=React.useState('fit'),[pageText,setPageText]=React.useState(''),[readerWidth,setReaderWidth]=React.useState(800);
  const canvas=React.useRef(null),closeButton=React.useRef(null),dialog=React.useRef(null),noteDirty=React.useRef(false);
  const close=React.useCallback(()=>{if(!noteDirty.current || window.confirm('阅读笔记已修改，关闭并丢弃本次更改？'))onClose();},[onClose]);
  React.useEffect(()=>{const element=canvas.current.parentElement;const observer=new ResizeObserver(()=>setReaderWidth(element.clientWidth));observer.observe(element);return()=>observer.disconnect();},[]);
  React.useEffect(()=>{
    const previous=document.activeElement;closeButton.current?.focus();
    const key=e=>{if(e.key==='Escape'){e.preventDefault();close();}if(e.key==='Tab'){const elements=[...dialog.current.querySelectorAll('button:not(:disabled),a[href],select,summary,textarea:not(:disabled)')].filter(element=>element.getClientRects().length);const first=elements[0],last=elements.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};
    const el=dialog.current;el.addEventListener('keydown',key);return()=>{el.removeEventListener('keydown',key);previous?.focus?.();};
  },[close]);
  React.useEffect(()=>{
    let stopped=false,timer,loadingTask;
    async function load(){
      try{
        if(!material){
          let value=await api('/pdf',{id:paper.id});
          while(value.status==='loading') {await new Promise(resolve=>{timer=setTimeout(resolve,1000);});if(stopped)return;value=await api('/pdf-status?id='+encodeURIComponent(paper.id));}
          if(stopped)return;if(value.status!=='ready')throw Error(value.error||'PDF 尚未就绪，请关闭后重试');
        }
        setStatus('正在打开 PDF…');
        const moduleUrl=BASE+'/assets/pdf.min.mjs', pdfjs=await import(/* webpackIgnore: true */ moduleUrl);
        if(stopped)return;pdfjs.GlobalWorkerOptions.workerSrc=BASE+'/assets/pdf.worker.min.mjs';
        const source=material?{data:new Uint8Array(material.bytes.slice(0))}:{url:BASE+'/pdf?id='+encodeURIComponent(paper.id),withCredentials:true};
        loadingTask=pdfjs.getDocument({...source,isEvalSupported:false,enableXfa:false,standardFontDataUrl:BASE+'/assets/standard_fonts/',wasmUrl:BASE+'/assets/wasm/'});
        const document=await loadingTask.promise;if(stopped){await document.destroy();return;}setDoc(document);setStatus('');
      }catch(e){if(!stopped){setError(e.message);setStatus('');}}
    }
    void load();return()=>{stopped=true;clearTimeout(timer);void loadingTask?.destroy();};
  },[paper.id,material]);
  React.useEffect(()=>{
    if(!doc)return;let stopped=false,render;
    setStatus('正在渲染第 '+page+' 页…');setPageText('');
    void(async()=>{try{const pdfPage=await doc.getPage(page);if(stopped)return;const scale=zoom==='fit'?Math.min(1.5,Math.max(0.2,(readerWidth-40)/pdfPage.getViewport({scale:1}).width)):1.25*Number(zoom);const viewport=pdfPage.getViewport({scale});const ratio=Math.min(window.devicePixelRatio||1,2);const target=canvas.current;target.width=Math.ceil(viewport.width*ratio);target.height=Math.ceil(viewport.height*ratio);target.style.width=viewport.width+'px';target.style.height=viewport.height+'px';render=pdfPage.render({canvas:target,canvasContext:target.getContext('2d'),viewport,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});await render.promise;if(stopped)return;const content=await pdfPage.getTextContent();if(!stopped){setPageText(content.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join(''));setStatus('');}}catch(e){if(!stopped&&e.name!=='RenderingCancelledException'){setError('PDF 渲染失败：'+e.message);setStatus('');}}})();
    return()=>{stopped=true;render?.cancel();};
  },[doc,page,zoom,readerWidth]);
  function downloadMaterial() {
    const url = URL.createObjectURL(new Blob([material.bytes], { type: 'application/pdf' }));
    const link = document.createElement('a'); link.href = url; link.download = material.name; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="drw-literature-overlay"><section ref={dialog} className="drw-literature-reader" role="dialog" aria-modal="true" aria-labelledby="drw-pdf-title">
    <header><div><h2 id="drw-pdf-title">{paper.title}</h2><p>{material ? paper.location : 'arXiv:' + paper.id}</p></div><button ref={closeButton} type="button" aria-label="关闭 PDF 阅读" onClick={close}><IconX size={19}/></button></header>
    <nav aria-label="PDF 阅读工具"><div><button type="button" aria-label="上一页 PDF" disabled={!doc||page<=1} onClick={()=>setPage(x=>x-1)}><IconChevronLeft size={17}/></button><span>{page} / {doc?.numPages||'—'}</span><button type="button" aria-label="下一页 PDF" disabled={!doc||page>=doc.numPages} onClick={()=>setPage(x=>x+1)}><IconChevronRight size={17}/></button><label>缩放<select value={zoom} onChange={e=>setZoom(e.target.value)}><option value="fit">适合宽度</option>{[.5,.75,1,1.25,1.5].map(x=><option key={x} value={x}>{x*100}%</option>)}</select></label></div><div>{paper.url?<a href={paper.url} target="_blank" rel="noopener noreferrer">{material?'查看来源':'arXiv 原文'}</a>:null}{doc?(material?<button type="button" onClick={downloadMaterial}>下载 PDF</button>:<a download href={BASE+'/pdf?download=1&id='+encodeURIComponent(paper.id)}>下载 PDF</a>):null}</div></nav>
    {error?<div role="alert" className="drw-extension-warning">{error}</div>:null}
    {status?<p role="status" className="drw-literature-status">{status}</p>:null}
    <div className="drw-literature-canvas"><canvas ref={canvas} role="img" aria-label={'文献 PDF 第 '+page+' 页'}/></div>
    {pageText?<details className="drw-literature-text"><summary>本页文字（可复制）</summary><p>{pageText}</p></details>:null}
    {!material?<ReadingNote paper={paper} dirtyRef={noteDirty} useUpdateGuard={useUpdateGuard}/>:null}
  </section></div>;
}

function useTeamPaperIndex() {
  const [source] = React.useState(createTeamLiteratureSource);
  const [result, setResult] = React.useState(null), [error, setError] = React.useState('');
  const pending = React.useRef(null);
  React.useEffect(() => () => pending.current?.abort(), []);
  function load() {
    if (!source) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setResult(null); setError('');
    void source.list(controller.signal).then(data => {
      if (!controller.signal.aborted) setResult(data);
    }).catch(failure => {
      if (!controller.signal.aborted) { setResult({ items: [] }); setError(failure.message); }
    });
  }
  return { available: !!source, result, error, load };
}

function TeamLiterature({ index, onOpen }) {
  const { available, result, load } = index;
  const [query, setQuery] = React.useState('');
  const [readError, setReadError] = React.useState(''), [opening, setOpening] = React.useState(null);
  const reading = React.useRef(null);
  React.useEffect(() => () => reading.current?.abort(), []);

  async function open(item) {
    if (reading.current) return;
    const operation = new AbortController();
    reading.current = operation; setOpening(materialSelectionKey(item)); setReadError('');
    try {
      const material = await item.sourceAdapter.read(item.id, operation.signal);
      if (operation.signal.aborted) return;
      if (!material?.bytes?.byteLength) throw Error('资料库未返回 PDF 内容。');
      onOpen({
        id: materialSelectionKey(item), title: item.title || item.name,
        location: materialSourceLocation(item), url: teamGitMaterialLink(item), material,
      });
    } catch (failure) {
      if (!operation.signal.aborted) setReadError(failure.message);
    } finally {
      reading.current = null;
      if (!operation.signal.aborted) setOpening(null);
    }
  }
  const term = query.trim().toLocaleLowerCase();
  const error = readError || index.error;
  const visible = result?.items.filter(item =>
    !term || [item.title, item.name, materialSourceLocation(item)].some(value => value?.toLocaleLowerCase().includes(term))) || [];
  return <div className="drw-literature-team">
    <div className="drw-literature-team-search">
      <label>搜索团队论文<input type="search" placeholder="标题、文件名或仓库路径" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <button type="button" onClick={() => { setReadError(''); load(); }} disabled={!available || !result}>刷新</button>
    </div>
    {error ? <p role="alert" className="drw-extension-warning">{error}</p> : null}
    {result?.warnings?.map(warning => <p key={warning} role="status" className="drw-extension-warning">{warning}</p>)}
    {!available ? <p className="drw-extension-empty">当前桌面资料库不可用。</p> : !result ? <p role="status">正在读取团队资料…</p> : null}
    {result && !visible.length && !error ? <p className="drw-extension-empty">{term ? '没有匹配的团队论文。' : '暂无可访问的团队论文。'}</p> : null}
    <div className="drw-literature-list">{visible.map(item => {
      const id = materialSelectionKey(item), origin = teamGitMaterialLink(item);
      return <article key={id} className="drw-literature-card drw-literature-team-card">
        <div className="drw-literature-meta"><span>团队 Git</span><span>全文 PDF</span></div>
        <h2>{item.title || item.name}</h2>
        <p className="drw-literature-team-path">{materialSourceLocation(item)}</p>
        <div className="drw-literature-card-actions">
          <button type="button" className="drw-extension-primary" disabled={!!opening} onClick={() => void open(item)}>{opening === id ? '正在打开 PDF…' : '阅读 PDF'}</button>
          {origin ? <a href={origin} target="_blank" rel="noopener noreferrer">查看来源</a> : null}
        </div>
      </article>;
    })}</div>
    {visible.length ? <TeamGitReadHelp message={result.teamGitReadHelp} /> : null}
  </div>;
}

export function LiteraturePage(props) {
  const [tab,setTab]=React.useState('recommendations'),[query,setQuery]=React.useState(''),[sort,setSort]=React.useState('relevance'),[result,setResult]=React.useState(null),[favorites,setFavorites]=React.useState([]),[busy,setBusy]=React.useState(false),[saving,setSaving]=React.useState(''),[error,setError]=React.useState(''),[searchError,setSearchError]=React.useState(''),[notice,setNotice]=React.useState(''),[reader,setReader]=React.useState(null),[selected,setSelected]=React.useState([]),[filter,setFilter]=React.useState('');
  const [favoritesError, setFavoritesError] = React.useState('');
  const [resolving, setResolving] = React.useState(false);
  const mounted=React.useRef(true),epoch=React.useRef(0),mutation=React.useRef(false),searchRestored=React.useRef(false);
  const recommendationAction = React.useRef(null);
  const tabButtons = React.useRef({});
  const feed = useRecommendationFeed(tab === 'recommendations');
  const team = useTeamPaperIndex();
  const closeReader=React.useCallback(()=>setReader(null),[]);
  props.useUpdateGuard?.('research-literature',false,busy||!!saving||resolving||feed.loading==='refresh');
  async function search(value=query,start=0,order=sort){
    const run=++epoch.current;setBusy(true);setSearchError('');setError('');setNotice('');setSelected([]);
    try{const data=await api(queryPath(value,start,order));if(mounted.current&&run===epoch.current){setResult(data);try{sessionStorage.setItem('dsh-rwb-literature-search',JSON.stringify({query:value,sort:order,start}));}catch{/* optional UI memory */}}}catch(e){if(mounted.current&&run===epoch.current)setSearchError(e.message);}finally{if(mounted.current&&run===epoch.current)setBusy(false);}
  }
  React.useEffect(()=>{
    mounted.current=true;
    void api('/favorites').then(data=>{
      if(!mounted.current)return;
      setFavorites(data.papers);
    }).catch(e=>{if(mounted.current)setFavoritesError(e.message);});
    return()=>{mounted.current=false;++epoch.current;recommendationAction.current?.abort();};
  },[]);
  function openTab(next){
    if(next===tab)return;
    if(tab==='recommendations'&&recommendationAction.current){
      recommendationAction.current.abort();
      recommendationAction.current=null;
      setResolving(false);
    }
    if(next==='team')team.load();
    if(next==='search'&&!searchRestored.current){
      searchRestored.current=true;
      let previous;
      try{previous=JSON.parse(sessionStorage.getItem('dsh-rwb-literature-search')||'null');}catch{/* optional UI memory */}
      if(previous?.query){setQuery(previous.query);setSort(previous.sort);void search(previous.query,previous.start,previous.sort);}
    }
    setTab(next);setSelected([]);setError('');setNotice('');
  }
  function handleTabKeys(event, index) {
    const last = LITERATURE_TABS.length - 1;
    let target;
    switch (event.key) {
      case 'ArrowLeft': target = index === 0 ? last : index - 1; break;
      case 'ArrowRight': target = index === last ? 0 : index + 1; break;
      case 'Home': target = 0; break;
      case 'End': target = last; break;
      default: return;
    }
    event.preventDefault();
    const [next] = LITERATURE_TABS[target];
    openTab(next);
    tabButtons.current[next]?.focus();
  }
  async function runPaperAction(paper, action) {
    if (tab !== 'recommendations') {
      await action(paper);
      return;
    }
    if (recommendationAction.current) return;
    const stored = favorites.find(item => item.id === paper.id) || result?.papers.find(item => item.id === paper.id);
    if (stored) {
      await action(stored);
      return;
    }
    const request = new AbortController();
    recommendationAction.current = request;
    setResolving(true);
    setError('');
    try {
      const data = await api(queryPath(paper.id, 0, 'relevance'), undefined, request.signal);
      if (request.signal.aborted) return;
      const resolved = data.papers.find(item => item.id === paper.id || (paper.id === paper.key && item.key === paper.key));
      if (!resolved) throw Error('arXiv 未返回这篇论文，请打开 arXiv 原文查看。');
      await action(resolved);
    } catch (failure) {
      if (!request.signal.aborted) setError(failure.message);
    } finally {
      if (!request.signal.aborted) {
        recommendationAction.current = null;
        setResolving(false);
      }
    }
  }
  async function toggle(paper){if(mutation.current)return;mutation.current=true;setSaving(paper.id);setError('');try{const saved=!favorites.some(x=>x.key===paper.key);const data=await api('/favorite',{id:paper.id,saved});if(mounted.current){setFavorites(data.papers);setFavoritesError('');setNotice(saved?'已收藏到本地文献库':'已取消收藏');}}catch(e){if(mounted.current)setError(e.message);}finally{mutation.current=false;if(mounted.current)setSaving('');}}
  async function downloadBib(ids){if(!ids.length)return;setError('');try{const response=await fetch(BASE+'/bibtex',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json','x-research-workbench-literature':'1'},body:JSON.stringify({ids})});if(!response.ok){const value=await response.json();throw Error(value.error);}const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='references.bib';link.click();setTimeout(()=>URL.revokeObjectURL(url),10000);setNotice('BibTeX 已导出');}catch(e){setError(e.message);}}
  const savedKeys=new Set(favorites.map(x=>x.key));
  const recommended = tab === 'recommendations';
  const searching = tab === 'search' && busy;
  const filterTerm = filter.trim().toLowerCase();
  const papers = recommended ? feed.data?.items || [] : tab === 'search' ? result?.papers || [] :
    favorites.filter(paper => !filterTerm || [paper.title, ...paper.authors, paper.id, ...paper.categories].join(' ').toLowerCase().includes(filterTerm));
  const selectedIds=selected.filter(id=>papers.some(x=>x.id===id));
  const panelError = error || (tab === 'search' ? searchError : tab === 'favorites' ? favoritesError : '');
  const paperPanel = <>
    {recommended ? <RecommendationControls feed={feed} resolving={resolving} onSearch={() => { openTab('search'); tabButtons.current.search?.focus(); }} /> :
      tab==='search'?<form className="drw-literature-search" onSubmit={e=>{e.preventDefault();void search();}}><label>搜索文献<input type="search" required minLength={2} maxLength={300} placeholder="关键词、论文标题、作者或 arXiv 编号" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>排序<select value={sort} onChange={e=>setSort(e.target.value)}><option value="relevance">相关性</option><option value="submittedDate">最新提交</option><option value="lastUpdatedDate">最近更新</option></select></label><button className="drw-extension-primary" type="submit" disabled={busy||query.trim().length<2}><IconSearch size={17}/>{busy?'搜索中…':'搜索'}</button></form>:<label className="drw-literature-filter">筛选收藏<input type="search" placeholder="标题、作者或研究方向" value={filter} onChange={e=>setFilter(e.target.value)}/></label>}
    {panelError?<div role="alert" className="drw-extension-warning">{panelError}</div>:null}{result?.stale&&tab==='search'?<div role="status" className="drw-extension-warning">{result.warning}</div>:null}{notice?<p role="status" className="drw-literature-notice">{notice}</p>:null}
    {!recommended && (searching||papers.length) ? <div className="drw-literature-toolbar"><span>{searching?'正在搜索 arXiv…':tab==='favorites'?papers.length+' 篇收藏':'共 '+result.total.toLocaleString()+' 条'}</span><div>{papers.length?<label><input type="checkbox" aria-label="选择本页全部文献" checked={selectedIds.length===papers.length} onChange={e=>setSelected(e.target.checked?papers.map(x=>x.id):[])}/>本页全选</label>:null}{selectedIds.length?<button type="button" onClick={()=>void downloadBib(selectedIds)}><IconDownload size={16}/>导出所选 ({selectedIds.length})</button>:tab==='favorites'&&favorites.length?<button type="button" onClick={()=>void downloadBib(favorites.map(x=>x.id))}>导出全部收藏</button>:null}</div></div>:null}
    {papers.length ? <div aria-busy={searching || (recommended && !!feed.loading)} className="drw-literature-list">
      {papers.map(paper => <PaperCard key={paper.id} paper={paper}
        sourceLabel={recommended ? RECOMMENDATION_LABELS[feed.data.source] : undefined}
        checked={selectedIds.includes(paper.id)} onSelect={recommended ? undefined : checked => setSelected(current => checked ? [...current, paper.id] : current.filter(id => id !== paper.id))}
        saved={savedKeys.has(paper.key)} saving={saving} disabled={recommended && resolving}
        onOpen={() => void runPaperAction(paper, setReader)}
        onFavorite={() => void runPaperAction(paper, toggle)}
        onBibtex={() => void runPaperAction(paper, resolved => downloadBib([resolved.id]))}
      />)}
    </div> : null}
    {!recommended&&!papers.length&&!searching?<div className="drw-extension-empty"><h2>{tab==='favorites'?(favorites.length?'没有匹配的收藏':'暂无收藏'):(result?'没有找到文献':'搜索 arXiv 文献')}</h2><p>{tab==='favorites'?(favorites.length?'试试其他筛选关键词。':'在搜索结果中点击「收藏」添加文献。'):(result?'试试其他关键词、作者或 arXiv 编号。':'输入关键词、作者或 arXiv 编号。')}</p></div>:null}
    {tab==='search'&&result?.papers.length?<nav className="drw-literature-pagination" aria-label="文献搜索分页"><button type="button" disabled={busy||!result.start} onClick={()=>void search(result.query,Math.max(0,result.start-20),result.sort)}>上一页</button><span>第 {Math.floor(result.start/20)+1} 页</span><button type="button" disabled={busy||result.start+20>=result.total||result.start>=1000} onClick={()=>void search(result.query,result.start+20,result.sort)}>下一页</button></nav>:null}
  </>;
  return <section className="drw-extension-page drw-literature-page" aria-label="文献库">
    <header className="drw-extension-heading"><div><h1>论文</h1>{props.navigation}</div><button type="button" onClick={props.onReturnChat}>返回聊天</button></header>
    <div className="drw-literature-tabs" role="tablist" aria-label="文献视图">
      {LITERATURE_TABS.map(([id, label], index) => <button key={id} ref={element => { tabButtons.current[id] = element; }} type="button" role="tab"
        id={'drw-literature-tab-'+id} aria-selected={tab===id} aria-controls={'drw-literature-'+id} tabIndex={tab===id?0:-1}
        onClick={() => openTab(id)} onKeyDown={event => handleTabKeys(event, index)}>
        {label}{id === 'favorites' ? <span>{favorites.length}</span> : null}
      </button>)}
    </div>
    {LITERATURE_TABS.map(([id]) => <div key={id} id={'drw-literature-'+id} role="tabpanel" aria-labelledby={'drw-literature-tab-'+id} hidden={tab!==id}>
      {tab===id ? id==='team' ? <TeamLiterature index={team} onOpen={setReader}/> : paperPanel : null}
    </div>)}
    {reader?<PdfReader key={reader.id} paper={reader} material={reader.material} onClose={closeReader} useUpdateGuard={props.useUpdateGuard}/>:null}
  </section>;
}
