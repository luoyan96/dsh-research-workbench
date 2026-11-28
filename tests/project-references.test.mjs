import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { runInNewContext } from 'node:vm';
import path from 'node:path';
import { transform } from 'esbuild';
import { createFileService, FILE_API } from '../src/workbench/files.js';
import { createPaperService } from '../src/papers.js';
import { makePptx } from '../src/workbench/office.js';
import { openOfficeZip, replaceOfficeXml } from '../src/workbench/office-import.js';

const connection = { requestRejection: req => req.headers.cookie === 'test=valid' ? undefined : 401 };
const repository = 'https://github.com/team/lab-library';
const revision = '8'.repeat(40);
const git = path => ({ kind: 'team-git', repository, path, revision });
const papers = [
  { name: 'method.pdf', title: 'First method', bytes: '%PDF-1.7\nPaper 1', origin: git('papers/method.pdf'), note: 'Page 1 finding.' },
  { name: 'comparison.pdf', title: 'Method comparison', bytes: '%PDF-1.7\nPaper 2', origin: git('papers/comparison.pdf'), note: 'Page 2 comparison.' },
];
const note = { name: 'reading.md', title: 'Lab reading note', bytes: 'Personal interpretation of both papers.', origin: { kind: 'personal', path: 'notes/reading.md' } };

function append(form, items) {
  for (const item of items) {
    form.append('references', new Blob([item.bytes]), item.name);
    form.append('referenceInfo', JSON.stringify({
      source: item.origin.kind === 'team-git' ? 'team' : 'personal',
      availability: item.note ? 'file' : 'text',
      representation: item.note ? 'fulltext' : 'notes',
      label: item.title,
      provenance: item.origin,
    }));
    form.append('referenceText', item.note || '');
  }
  return form;
}

test('a team master and three references persist in PPT, then the same PDF can be attached to an existing paper', async t => {
  const root = await mkdtemp(path.join(tmpdir(), 'workbench-project-references-'));
  const paperService = createPaperService({ root, connection });
  const office = { call: async () => ({}) };
  const files = createFileService({ root, connection, office });
  const server = createServer((req, res) => req.url.startsWith(FILE_API) ? files.handle(req, res) : paperService.handle(req, res));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await paperService.dispose();
    await files.idle();
    await rm(root, { recursive: true, force: true });
  });
  const base = 'http://127.0.0.1:' + server.address().port;
  const cookie = { cookie: 'test=valid' };
  const fileHeaders = { ...cookie, 'x-research-workbench-files': '1' };
  const paperHeaders = { ...cookie, 'x-research-workbench-paper': '1' };
  const post = (url, data, headers = fileHeaders) => fetch(base + url, { method: 'POST', headers, body: data instanceof FormData ? data : JSON.stringify(data) });
  const bytes = makePptx({ title: 'Group meeting', slides: [{ title: 'Method' }, { title: 'Comparison' }] });
  const template = git('masters/group-meeting.pptx');
  const form = new FormData();
  form.set('file', new Blob([bytes]), 'group-meeting.pptx');
  form.set('templateSource', 'team');
  form.set('templateInfo', JSON.stringify({ source: 'team', availability: 'file', provenance: template }));
  form.set('purpose', 'group-meeting');
  append(form, [papers[0], note]);
  const started = await post(FILE_API + '/start?kind=slides', form);
  assert.equal(started.status, 201);
  let { item } = await started.json();
  assert.deepEqual(item.templateMaterial.provenance, template);
  assert.deepEqual(await readFile(item.originalPath), bytes);
  const deck = FILE_API + '/' + item.id;
  const addForm = append(new FormData(), [papers[1]]);
  addForm.set('referenceRevision', String(item.referenceRevision));
  assert.equal((await post(deck + '/references', addForm, cookie)).status, 403);
  const add = await post(deck + '/references', addForm);
  assert.equal(add.status, 200);
  ({ item } = await add.json());
  assert.equal(item.references.length, 3);
  const retried = await post(deck + '/references', addForm);
  assert.equal(retried.status, 200);
  assert.deepEqual((await retried.json()).item.references, item.references);
  assert.deepEqual(item.references.map(entry => entry.representation), ['fulltext', 'notes', 'fulltext']);
  const [first, personal, second] = item.references;
  assert.equal(first.sourcePath, repository + ' / ' + papers[0].origin.path);
  assert.deepEqual(second.provenance, papers[1].origin);
  assert.equal(await readFile(second.textPath, 'utf8'), papers[1].note);
  for (const [slide, referenceIds] of [[1, [first.id]], [2, [second.id, personal.id]]]) {
    const response = await post(deck + '/citations', { revision: item.revision, slide, referenceIds });
    assert.equal(response.status, 200);
    ({ item } = await response.json());
  }
  assert.deepEqual(item.slideCitations, { 1: [first.id], 2: [second.id, personal.id] });
  assert.equal((await post(deck + '/citations', { revision: item.revision, slide: 3, referenceIds: [] })).status, 400);
  const ppt = openOfficeZip(bytes);
  const presentation = ppt.get('ppt/presentation.xml').replace(/(<p:sldId [^>]+\/>)(<p:sldId [^>]+\/>)/, '$2$1');
  await writeFile(item.path, replaceOfficeXml(bytes, new Map([['ppt/presentation.xml', presentation]])));
  const restored = createFileService({ root, connection, office });
  await restored.ready;
  const reopened = await restored.one(item.id);
  assert.deepEqual(reopened.references, item.references);
  assert.deepEqual(reopened.templateMaterial.provenance, template);
  assert.deepEqual(reopened.slideCitations, { 1: [second.id, personal.id], 2: [first.id] });

  const paper = await paperService.create('Existing paper');
  const project = '/research-workbench/api/papers/' + paper.id + '/assistant';
  const attach = append(new FormData(), [papers[0]]);
  attach.set('revision', '0');
  const attached = await post(project + '/references', attach, paperHeaders);
  assert.equal(attached.status, 200);
  const { assistant } = await attached.json();
  assert.equal(assistant.sessionId, null);
  assert.equal(assistant.references.length, 1);
  assert.notEqual(assistant.references[0].id, first.id);
  assert.deepEqual(assistant.references[0].provenance, first.provenance);
  assert.equal((await post(project + '/references', attach, paperHeaders)).status, 200);
  assert.equal((await post(project, { sessionId: 'writing-session' }, paperHeaders)).status, 200);
  const references = JSON.parse(paperService.prompt('writing-session')).researchPaper.references;
  assert.equal(await readFile(references[0].path, 'utf8'), papers[0].bytes);
  assert.notEqual(references[0].path, first.path);
  assert.equal(paperService.prompt('unrelated-session'), '');
  assert.equal((await post(deck + '/citations', { revision: item.revision, slide: 1, referenceIds: [references[0].id] })).status, 400);
  const removed = await post(deck + '/references/remove', { referenceRevision: item.referenceRevision, referenceId: second.id });
  assert.equal(removed.status, 200);
  assert.deepEqual((await removed.json()).item.slideCitations, { 1: [first.id], 2: [personal.id] });
  await assert.rejects(readFile(second.path), { code: 'ENOENT' });
});

test('the picker discovers a team PDF once and reads incoming references plus a new template in the same native click', async () => {
  const matching = { id: 'team-raw', name: 'test.pdf', title: 'Method in paper', source: 'team', availability: 'file', provenance: git('2026/test.pdf') };
  const handoffId = 'staged';
  const template = { id: 'template', name: 'layout.pptx', source: 'team' };
  const calls = [];
  const limitation = '团队 Git 单份直读上限为 20 MiB，Git LFS 原件需通过其他已授权来源选用。';
  const warning = '团队 Git 资料过多，当前仅列出部分文件。';
  const listRequests = [];
  let legacyHost = false;
  const host = {
    async list({ kind, extensions }) {
      assert.equal(kind, 'reference');
      listRequests.push(extensions && [...extensions]);
      if (legacyHost && extensions) throw Error('Error invoking bridge: 模板格式无效。');
      return {
        items: [matching, { ...matching, id: 'team-catalog' }, { ...matching, id: 'other', source: 'personal', provenance: undefined }],
        warnings: [limitation, warning],
      };
    },
    async read({ kind, id }) {
      assert.equal(kind, 'reference');
      assert.equal(id, 'team-catalog');
      throw Error('无法取用「test.pdf」。请核对权限、文件版本或大小，再刷新后重试。');
    },
    async readMany() {
      assert.fail('Staged materials and the selected master must use one native confirmation');
    },
    async readUseIn(input) {
      calls.push(structuredClone(input));
      return [{ kind: 'reference', id: matching.id, name: matching.name }, { kind: 'template', id: template.id, name: template.name }];
    },
  };
  const src = await readFile(new URL('../src/material-picker.jsx', import.meta.url), 'utf8');
  const { code } = await transform(src, { format: 'cjs', loader: 'jsx' });
  const module = { exports: {} };
  const react = { createElement: (type, props, ...children) => ({ type, props, children }) };
  runInNewContext(code, { module, require: () => react, window: { __DSH_WORKBENCH_MATERIALS__: host } });
  const { createHandoffMaterials, createTeamLiteratureSource, loadHostMaterials, materialSourceLocation, teamGitMaterialLink, TeamGitReadHelp } = module.exports;
  const { items, warnings, teamGitReadHelp } = await createTeamLiteratureSource().list();
  assert.deepEqual(listRequests, [['.pdf']]);
  assert.deepEqual([...warnings], [warning]);
  assert.equal(teamGitReadHelp, limitation);
  const help = TeamGitReadHelp({ message: teamGitReadHelp });
  assert.equal(help.type, 'details');
  assert.equal(help.props.open, undefined);
  assert.equal(help.children[0].type, 'summary');
  assert.equal(items.length, 1);
  assert.equal(items[0].title, matching.title);
  assert.equal(items[0].representation, 'fulltext');
  await assert.rejects(items[0].sourceAdapter.read(items[0].id), /无法取用「test\.pdf」/);
  assert.equal(teamGitMaterialLink(items[0]), repository + '/blob/' + revision + '/2026/test.pdf');
  assert.equal(teamGitMaterialLink({ provenance: { ...matching.provenance, repository: 'https://token@github.com/team/lab-library' } }), '');
  assert.equal(materialSourceLocation({ path: 'C:/workbench/reference/reading.md', provenance: note.origin }), note.origin.path);
  const selected = createHandoffMaterials({ id: handoffId, items: [matching, { ...matching, id: 'omitted' }] });
  const chosenTemplate = { ...template, sourceAdapter: { host, kind: 'template' } };
  const read = loadHostMaterials([chosenTemplate, selected[0]]);
  assert.deepEqual(calls, [{ id: handoffId, selectionIds: [matching.id], selections: [{ id: template.id, kind: 'template' }] }]);
  assert.equal((await read).size, 2);
  legacyHost = true;
  assert.equal((await createTeamLiteratureSource().list()).items.length, 1);
  assert.deepEqual(listRequests, [['.pdf'], ['.pdf'], undefined]);
});
