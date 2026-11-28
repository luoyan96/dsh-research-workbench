import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createPaperService } from '../src/papers.js';
import { createLiteratureService } from '../src/workbench/literature.js';
import { createPaperMaterialHandler } from '../src/workbench/paper-materials.js';

const id = '1706.03762v1';
const feed = `<feed><totalResults>1</totalResults><entry><id>http://arxiv.org/abs/${id}</id><title>Synthetic source</title><summary>Verified abstract</summary><author><name>A. Researcher</name></author></entry></feed>`;
const pdf = '%PDF-1.7\nSynthetic PDF bytes';
const cookies = { cookie: 'test=yes' };
const intent = { ...cookies, 'x-research-workbench-paper': '1' };
const connection = { requestRejection: req => req.headers.cookie === cookies.cookie ? undefined : 401 };

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'paper-materials-'));
  const papers = createPaperService({ root, connection });
  const literatureOptions = { root, connection, intervalMs: 0, fetchImpl: async url => new Response(url.includes('/api/') ? feed : pdf) };
  const literature = createLiteratureService(literatureOptions);
  const materials = createPaperMaterialHandler(papers, literature, connection);
  const server = createServer((req, res) => {
    if (req.url.startsWith('/research-workbench/paper-materials')) return materials(req, res);
    if (req.url.startsWith('/research-workbench/literature')) return literature.handle(req, res);
    return papers.handle(req, res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await papers.dispose();
    await literature.dispose();
    await rm(root, { recursive: true, force: true });
  });
  return { papers, literature, literatureOptions, root, base: `http://127.0.0.1:${server.address().port}/research-workbench` };
}

test('literature picker distinguishes metadata, cached PDFs and notes with reusable bytes', async t => {
  const { papers, literature, literatureOptions, base, root } = await fixture(t);
  const project = await papers.create('合成论文');
  await papers.saveSource(project.id, 'notes.txt', 'Existing project note', null);
  const build = path.join(root, 'papers', project.id, 'build');
  await mkdir(build);
  await writeFile(path.join(build, 'main.pdf'), pdf);
  await literature.search({ query: 'synthetic' });
  await literature.favorite(id, true);
  const endpoint = base + '/paper-materials';
  const list = async () => (await (await fetch(endpoint, { headers: cookies })).json()).items;
  const read = (itemId, headers = cookies) => fetch(endpoint + '/read?id=' + encodeURIComponent(itemId), { headers });
  assert.equal((await fetch(endpoint)).status, 403);
  assert.deepEqual((await list()).filter(item => item.source === 'literature').map(item => item.availability), ['metadata']);
  assert.match(await (await read('literature:metadata:' + id)).text(), /Verified abstract/);
  assert.equal((await read('literature:pdf:' + id)).status, 404);
  assert.equal((await read('paper:file:' + project.id + ':../secrets.txt')).status, 400);
  const projectNote = (await list()).find(item => item.id === 'paper:file:' + project.id + ':notes.txt');
  assert.equal(projectNote.availability, 'text');
  assert.equal(await (await read(projectNote.id)).text(), 'Existing project note');
  assert.equal((await list()).find(item => item.id === 'paper:pdf:' + project.id).availability, 'file');
  assert.equal(await (await read('paper:pdf:' + project.id)).text(), pdf);

  await literature.pdf(id, true);
  for (let i = 0; i < 100 && (await literature.pdf(id)).status === 'loading'; i++) await new Promise(resolve => setTimeout(resolve, 5));
  await literature.favorite(id, false);
  const postNote = (content, revision) => fetch(base + '/literature/note', {
    method: 'POST', headers: { ...cookies, 'x-research-workbench-literature': '1', 'content-type': 'application/json' },
    body: JSON.stringify({ id, content, revision }),
  });
  assert.equal((await postNote('Existing reading note', null)).status, 200);
  assert.equal((await postNote('Stale overwrite', null)).status, 409);
  assert.deepEqual((await list()).filter(item => item.source === 'literature').map(item => item.availability), ['metadata', 'file', 'text']);
  assert.equal(await (await read('literature:pdf:' + id)).text(), pdf);
  assert.match(await (await read('literature:note:' + id)).text(), /Existing reading note/);
  assert.equal((await read('literature:note:' + id, { ...cookies, origin: 'https://example.invalid' })).status, 403);
  const restarted = createLiteratureService(literatureOptions);
  try { assert.deepEqual((await restarted.listMaterials()).map(item => item.id), ['literature:metadata:' + id, 'literature:pdf:' + id, 'literature:note:' + id]); }
  finally { await restarted.dispose(); }
});

test('LaTeX project references persist, preserve source bytes and stay with the bound writing session', async t => {
  const { papers, base, root } = await fixture(t);
  const project = await papers.create('Paper workspace');
  const endpoint = base + '/api/papers/' + project.id + '/assistant';
  const post = (route, body, headers = intent) => fetch(endpoint + route, {
    method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  assert.equal((await post('', { sessionId: 'paper-session' }, cookies)).status, 403);
  const bound = await post('', { sessionId: 'paper-session' });
  assert.equal(bound.status, 200);
  const { assistant } = await bound.json();
  assert.equal(assistant.sessionId, 'paper-session');
  assert.deepEqual(assistant.references, []);
  const form = new FormData();
  form.set('revision', '0');
  form.append('references', new Blob(['Data from team project']), 'team-method.txt');
  form.append('referenceInfo', JSON.stringify({ source: 'team', availability: 'text' }));
  form.append('referenceText', '');
  const attach = () => fetch(endpoint + '/references', { method: 'POST', headers: intent, body: form });
  const attached = await attach();
  assert.equal(attached.status, 200);
  assert.equal((await attach()).status, 409);
  const item = (await attached.json()).assistant.references[0];
  assert.equal(item.name, 'team-method.txt');
  assert.equal(item.source, 'team');
  assert.equal(papers.prompt('unrelated-session'), '');
  const prompt = JSON.parse(papers.prompt('paper-session')).researchPaper;
  assert.equal(prompt.id, project.id);
  assert.equal(await readFile(prompt.references[0].path, 'utf8'), 'Data from team project');
  assert.ok(!(await papers.details(project.id)).files.some(file => file.path.endsWith('team-method.txt')));
  assert.equal((await papers.list())[0].assistantReferences, undefined);

  const restarted = createPaperService({ root, connection });
  const reopenedServer = createServer((req, res) => restarted.handle(req, res));
  await new Promise(resolve => reopenedServer.listen(0, '127.0.0.1', resolve));
  try {
    const reopened = await fetch(`http://127.0.0.1:${reopenedServer.address().port}/research-workbench/api/papers/${project.id}/assistant`, { headers: cookies });
    assert.equal(reopened.status, 200);
    assert.equal((await reopened.json()).assistant.sessionId, 'paper-session');
    assert.equal(JSON.parse(restarted.prompt('paper-session')).researchPaper.references[0].name, item.name);
  } finally {
    await new Promise(resolve => reopenedServer.close(resolve));
    await restarted.dispose();
  }
  assert.equal((await post('/references/remove', { revision: 1, referenceId: item.id })).status, 200);
  assert.deepEqual(JSON.parse(papers.prompt('paper-session')).researchPaper.references, []);
  await assert.rejects(readFile(prompt.references[0].path), { code: 'ENOENT' });
  await papers.archive(project.id);
  assert.equal(papers.prompt('paper-session'), '');
});
