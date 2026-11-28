import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (name) => readFile(new URL(name, root), 'utf8');

function makeReact() {
  return {
    useState: initial => [typeof initial === 'function' ? initial() : initial, () => {}],
    useRef: initial => ({ current: initial }),
    useEffect: () => {},
    useCallback: cb => cb,
    useMemo: fn => fn(),
    forwardRef: render => props => render(props, null),
    useSyncExternalStore: (_subscribe, snapshot) => snapshot(),
    createElement: (type, props, ...children) => ({
      type,
      props: {
        ...(props ?? {}),
        children: children.length === 1 ? children[0] : children,
      },
    }),
  };
}

function loadBrowserModule(source) {
  let registered;
  const window = {
    __ModuleLoader__: {
      load(entry) { registered = entry; },
    },
  };
  vm.runInNewContext(source, { window }, { timeout: 2500, filename: 'lib/client.js' });
  assert.ok(registered, 'client bundle must register with the DSH module loader');
  const module = registered.factory((id) => {
    assert.equal(id, 'react', 'the browser plugin must reuse host React');
    return makeReact();
  });
  return { id: registered.id, module };
}

function fakeHost() {
  const registrations = [];
  const effects = [];
  const elementStyles = [];
  const selected = [];
  const document = {
    head: {
      appendChild(node) { elementStyles.push(node); },
    },
    createElement(tag) {
      assert.equal(tag, 'style');
      return {
        type: tag,
        textContent: '',
        setAttribute(key, value) { this[key] = value; },
        remove() { elementStyles.splice(elementStyles.indexOf(this), 1); },
      };
    },
  };
  const ctx = {
    layout: { selectPanel(value) { selected.push(value); } },
    effect(factory) {
      const disposer = factory();
      effects.push(disposer);
      return disposer;
    },
    slots: {
      inject(name, callback) {
        const result = callback();
        if (result && typeof result.next === 'function') {
          for (const entry of result) assert.equal(typeof entry, 'function');
        }
      },
      register(options, Component) {
        const record = { options, Component };
        registrations.push(record);
        return () => {
          const n = registrations.indexOf(record);
          if (n >= 0) registrations.splice(n, 1);
        };
      },
    },
  };
  return { ctx, document, registrations, effects, elementStyles, selected };
}

function flatten(node) {
  if (node == null || typeof node === 'boolean') return [];
  if (Array.isArray(node)) return node.flatMap(flatten);
  if (typeof node !== 'object') return [node];
  if (typeof node.type === 'function') return flatten(node.type(node.props));
  return [node, ...flatten(node.props?.children)];
}

function textOf(node) {
  return flatten(node).filter(x => typeof x === 'string' || typeof x === 'number').join('');
}

test('manifest declares a DSH self-activating client bundle', async () => {
  const manifest = JSON.parse(await read('package.json'));
  assert.equal(manifest.name, 'dsh-research-workbench');
  assert.equal(manifest.dsh.client.platform, 'web');
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-layout'));
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-sidebar'));
  assert.ok(manifest.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-renderer'));
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(manifest.exports['./client'], './lib/client.js');
  assert.match(await read('cordis.patch.yml'), /name: 'dsh-research-workbench'/);
});

test('checked-in client artifacts are exactly regenerated from their source', async () => {
  const client = (await read('lib/client.js')).replace(/\/\* NATIVE_OFFICE_BEGIN \*\/[\s\S]*?\/\* NATIVE_OFFICE_END \*\//, '/* NATIVE_OFFICE_CLIENT */').replace(/\/\* FILE_WORKSPACE_BEGIN \*\/[\s\S]*?\/\* FILE_WORKSPACE_END \*\//, '/* FILE_WORKSPACE_CLIENT */').replace(/\/\* RESEARCH_EXTENSION_BEGIN \*\/[\s\S]*?\/\* RESEARCH_EXTENSION_END \*\//, '/* RESEARCH_EXTENSION_CLIENT */');
  assert.equal(client, await read('src/client.js'));
  assert.equal(await read('lib/index.js'), await read('src/index.js'));
  assert.equal(await read('lib/papers.js'), await read('src/papers.js'));
  for (const name of ['content','office','office-import','tools','deadlines','updates','update-archive','native-office-activity','office-workspace','files','competitions','servers','server-tools','ssh-credentials','service-utils','literature']) assert.equal(await read(`lib/workbench/${name}.js`), await read(`src/workbench/${name}.js`));
});

test('browser module registers four sidebar workflows and retains every old main route', async () => {
  const { id, module } = loadBrowserModule(await read('lib/client.js'));
  assert.equal(id, 'dsh-research-workbench');
  assert.deepEqual(Array.from(module.inject), ['slots', 'layout', 'remote', 'remote.settings', 'sessions']);
  assert.equal(typeof module.apply, 'function');

  const host = fakeHost();
  // source accesses document from its vm world; use the host's fake document.
  // Re-run in a global with both fields, keeping its same module-loader contract.
  let entry;
  vm.runInNewContext(await read('lib/client.js'), {
    window: { __ModuleLoader__: { load(value) { entry = value; } }, __DSH_WORKBENCH_MATERIALS__: {}, addEventListener() {}, removeEventListener() {} },
    document: host.document,
    setInterval: () => 1, clearInterval() {},
  }, { timeout: 2500 });
  const react = makeReact();
  const plugin = entry.factory((name) => {
    assert.equal(name, 'react');
    return react;
  });
  plugin.apply(host.ctx);
  const main = host.registrations.filter(x => x.options.name === 'main');
  const sidebar = host.registrations.filter(x => x.options.name === 'sidebar.panellist');
  assert.equal(main.length, 10);
  assert.equal(sidebar.length, 4);
  assert.deepEqual(main.map(x => x.options.key), [
    'research-literature', 'research-documents', 'research-slides', 'research-contests',
    'research-papers', 'research-ccf', 'research-proposals', 'research-ip', 'research-competitions', 'research-servers',
  ]);
  assert.deepEqual(sidebar.map(x => [x.options.id, x.options.label, x.options.order]), [
    ['research-literature', '论文', 20],
    ['research-documents', '文档写作', 30],
    ['research-slides', 'PPT', 40],
    ['research-contests', '竞赛', 50],
  ]);
  assert.equal(host.elementStyles.length, 1);
  const updates = host.registrations.find(x => x.options.name === 'plugins.detail.section');
  assert.ok(updates, 'updates belong to the native plugin detail page');
  assert.ok(host.registrations.some(x => x.options.name === 'settings.section' && x.options.id === 'research-native-office'));
  assert.equal(updates.Component({ subject: { kind: 'bundle', pkg: { name: 'other-plugin' } } }), null);
  assert.match(textOf(updates.Component({ subject: { kind: 'bundle', pkg: { name: 'dsh-research-workbench' } } })), /版本与更新/);
  assert.match(host.elementStyles[0].textContent, /\.drw-artifact-workspace/);
  for (const record of sidebar) {
    const icon = record.Component({ size: 20, active: false });
    assert.equal(typeof icon.type, 'function');
  }

  const render = id => {
    const record = main.find(item => item.options.key === id);
    return record.Component(record.options.inject());
  };
  const interactive = (id, unwrap = false) => {
    const values = [];
    return () => {
      let next = 0;
      const defaults = react.useState;
      react.useState = initial => {
        const index = next++;
        if (index === values.length) values.push(typeof initial === 'function' ? initial() : initial);
        return [values[index], update => { values[index] = typeof update === 'function' ? update(values[index]) : update; }];
      };
      try {
        const page = render(id);
        return unwrap ? page.type(page.props) : page;
      } finally { react.useState = defaults; }
    };
  };
  const button = (page, label) => flatten(page).find(x => x?.type === 'button' && textOf(x) === label);
  const proposalPage = render('research-proposals');
  assert.match(textOf(proposalPage), /项目书/);
  assert.match(textOf(proposalPage), /上传文件或模板/);
  await button(proposalPage, '返回聊天').props.onClick();
  assert.equal(host.selected.at(-1), null);

  const paperHub = interactive('research-literature');
  const libraryPage = paperHub();
  assert.equal(button(libraryPage, '文献库').props['aria-current'], 'page');
  assert.ok(button(libraryPage, '论文写作'));
  assert.ok(button(libraryPage, '投稿工具'));
  const literatureTabs = flatten(libraryPage).filter(node => node?.props?.role === 'tab');
  assert.equal(textOf(literatureTabs[0]), '助理推荐');
  assert.equal(literatureTabs[0].props['aria-selected'], true);
  assert.equal(textOf(literatureTabs[1]), '搜索文献');
  assert.equal(literatureTabs[1].props['aria-selected'], false);
  button(libraryPage, '论文写作').props.onClick();
  assert.ok(button(paperHub(), '新建论文'));
  button(paperHub(), '投稿工具').props.onClick();
  assert.match(textOf(paperHub()), /CCF 分级/);

  const paperPage = render('research-papers');
  assert.equal(button(paperPage, '论文写作').props['aria-current'], 'page');
  assert.ok(button(paperPage, '新建论文'));
  assert.match(textOf(paperPage), /正在加载本地论文项目/);
  await button(paperPage, '返回聊天').props.onClick();
  assert.equal(host.selected.at(-1), null);

  const submissionPage = render('research-ccf');
  assert.equal(button(submissionPage, '投稿工具').props['aria-current'], 'page');
  assert.match(textOf(submissionPage), /CCF 分级/);
  const documents = interactive('research-documents', true);
  const documentPage = documents();
  button(documentPage, '新建文档').props.onClick();
  assert.match(textOf(documentPage), /最近文档/);
  for (const label of ['项目申报书', '专利技术交底书', '软件著作权材料']) assert.ok(button(documents(), label), label);
  button(documents(), '软件著作权材料').props.onClick();
  assert.ok(button(documents(), '从资料库选择 Word 模板'));
  assert.ok(button(documents(), '打开工作副本'));
  assert.match(textOf(render('research-ip')), /专利与软著/);

  const slidePage = render('research-slides');
  for (const label of ['选择团队 PPT 母版', '添加参考资料', '创建组会 PPT', '打开已有文件', '本地上传', '选用其他 PPT 模板']) {
    assert.ok(button(slidePage, label), label);
  }
  assert.match(textOf(slidePage), /组会汇报/);

  for (const id of ['research-contests', 'research-competitions']) {
    const page = render(id);
    assert.ok(button(page, '参赛文档'));
    assert.ok(button(page, '参赛 PPT'));
    assert.match(textOf(page), /赛事搜索/);
  }
  const contest = interactive('research-contests');
  button(contest(), '参赛 PPT').props.onClick();
  assert.match(textOf(contest()), /上传文件或模板/);
  assert.ok(button(contest(), '从资料库选择 PPT 模板'));
  button(contest(), '返回竞赛').props.onClick();
  assert.match(textOf(contest()), /赛事搜索/);
  assert.match(textOf(render('research-servers')), /添加服务器/);
  const { runtime } = main.find(item => item.options.key === 'research-slides').options.inject();
  const sessionDraft = { text: '已有会话草稿' };
  const input = {
    draftSnapshot: sessionDraft,
    actions: { setDraft(value) { sessionDraft.text = value; }, persistDraft() {} },
  };
  host.ctx.sessions = { scope: () => ({ get: () => ({ input: { for: () => input } }) }) };
  assert.equal(runtime.seed({ sessionId: 'slides-session' }, '另一份待带入草稿'), false);
  assert.equal(sessionDraft.text, '已有会话草稿');
  sessionDraft.text = '';
  assert.equal(runtime.seed({ sessionId: 'slides-session' }, '另一份待带入草稿'), true);
  assert.equal(sessionDraft.text, '另一份待带入草稿');

  // The component cannot silently replace the existing DSH brand or chat panel.
  assert.ok(!main.some(x => x.options.key === 'conversation'));
  assert.ok(!host.registrations.some(x => x.options.name.startsWith('sidebar.brand.')));
  for (const dispose of host.effects) dispose();
  assert.equal(host.elementStyles.length, 0, 'unloading must remove plugin CSS');
});

test('the plugin does not scrape or mutate the existing DSH DOM structure', async () => {
  const source = await read('src/client.js');
  assert.doesNotMatch(source, /MutationObserver|querySelector|innerHTML|appendChild\(.*sidebar|data-dsh-catnap/);
  assert.doesNotMatch(source, /sidebar\.brand\.|conversation\.hero\.brand/);
});
