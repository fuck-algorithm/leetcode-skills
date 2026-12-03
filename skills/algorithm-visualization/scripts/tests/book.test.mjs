import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateCatalog, searchCatalog, resolveReadingRoute, renderIndexes } from '../book.mjs';

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-book-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'book/00-guide'), { recursive: true });
  const chapters = [
    { id: 'B00-C001', volume: 'B00', title: '阅读导航', summary: '如何按任务读取', status: 'ready', path: 'book/00-guide/001-reading.md', tags: ['导航'], dependsOn: [] },
    { id: 'B00-C002', volume: 'B00', title: '箭头与数据流', summary: '源到目标', status: 'ready', path: 'book/00-guide/002-arrows.md', tags: ['箭头', 'flow'], dependsOn: ['B00-C001'] },
    { id: 'B00-C003', volume: 'B00', title: '未来专题', summary: '尚未撰写', status: 'planned', path: null, tags: ['箭头'], dependsOn: [] }
  ];
  for (const chapter of chapters.filter(c => c.path)) {
    fs.writeFileSync(path.join(root, chapter.path), `# ${chapter.id} ${chapter.title}\n\n实际规范正文。\n`);
  }
  const catalog = {
    schemaVersion: 1,
    title: '测试书籍',
    volumes: [{ id: 'B00', title: '导航卷', directory: 'book/00-guide', summary: '阅读与维护' }],
    chapters,
    routes: [{ id: 'canvas', title: '绘制画布', chapters: ['B00-C002'] }],
    legacy: []
  };
  return { root, catalog };
}

test('valid catalog accepts ready and explicitly planned chapters', t => {
  const { root, catalog } = fixture(t);
  assert.deepEqual(validateCatalog(catalog, root), []);
});

test('rejects duplicate IDs, missing files, and unsafe paths', t => {
  const { root, catalog } = fixture(t);
  catalog.chapters.push({ ...catalog.chapters[0] });
  catalog.chapters[1].path = '../escape.md';
  fs.unlinkSync(path.join(root, catalog.chapters[0].path));
  const errors = validateCatalog(catalog, root).join('\n');
  assert.match(errors, /重复.*B00-C001/);
  assert.match(errors, /安全路径/);
  assert.match(errors, /文件不存在/);
});

test('rejects missing prerequisites, dependency cycles, and planned route members', t => {
  const { root, catalog } = fixture(t);
  catalog.chapters[0].dependsOn = ['B00-C002', 'B99-C999'];
  catalog.routes[0].chapters.push('B00-C003');
  const errors = validateCatalog(catalog, root).join('\n');
  assert.match(errors, /不存在.*B99-C999/);
  assert.match(errors, /循环依赖/);
  assert.match(errors, /planned/);
});

test('rejects orphan chapters, broken local links, and false planned content', t => {
  const { root, catalog } = fixture(t);
  fs.writeFileSync(path.join(root, 'book/00-guide/orphan.md'), '# 遗漏');
  fs.appendFileSync(path.join(root, catalog.chapters[0].path), '\n[错误链接](missing.md)\n');
  catalog.chapters[2].path = 'book/00-guide/not-written.md';
  const errors = validateCatalog(catalog, root).join('\n');
  assert.match(errors, /未登记.*orphan/);
  assert.match(errors, /链接不存在.*missing/);
  assert.match(errors, /planned.*path/);
});

test('find searches metadata without loading chapters and labels planned results', t => {
  const { catalog } = fixture(t);
  assert.deepEqual(searchCatalog(catalog, '箭头').map(c => c.id), ['B00-C002', 'B00-C003']);
  assert.equal(searchCatalog(catalog, 'FLOW')[0].id, 'B00-C002');
  assert.equal(searchCatalog(catalog, '不存在').length, 0);
});

test('route expands prerequisites once, in order, and rejects unknown routes', t => {
  const { catalog } = fixture(t);
  assert.deepEqual(resolveReadingRoute(catalog, 'canvas').map(c => c.id), ['B00-C001', 'B00-C002']);
  assert.throws(() => resolveReadingRoute(catalog, 'unknown'), /未知阅读路线/);
});

test('indexes link only real content, distinguish planned, and are deterministic', t => {
  const { catalog } = fixture(t);
  const indexes = renderIndexes(catalog);
  assert.deepEqual(indexes, renderIndexes(catalog));
  assert.match(indexes['book/README.md'], /00-guide\/README.md/);
  assert.match(indexes['book/00-guide/README.md'], /001-reading.md/);
  assert.match(indexes['book/00-guide/README.md'], /规划中/);
  assert.doesNotMatch(indexes['book/00-guide/README.md'], /\]\(null\)/);
});

test('malformed chapter ID reports a validation error rather than crashing', t => {
  const { root, catalog } = fixture(t);
  delete catalog.chapters[0].id;
  assert.match(validateCatalog(catalog, root).join('\n'), /章节 ID 非法/);
});

test('checks skill entry and compatibility navigation links too', t => {
  const { root, catalog } = fixture(t);
  fs.writeFileSync(path.join(root, 'SKILL.md'), '# Skill\n[坏链接](book/missing.md)\n');
  assert.match(validateCatalog(catalog, root).join('\n'), /SKILL.md.*missing/);
});

test('real book routes contain only readable chapters and preserve prerequisite order', async () => {
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'book/catalog.json'), 'utf8'));
  assert.deepEqual(validateCatalog(catalog, path.resolve(root)), []);
  for (const route of catalog.routes) {
    const expanded = resolveReadingRoute(catalog, route.id);
    const seen = new Set();
    for (const chapter of expanded) {
      assert.equal(chapter.status, 'ready');
      for (const dep of chapter.dependsOn) assert.ok(seen.has(dep), `${dep} must precede ${chapter.id}`);
      assert.ok(!seen.has(chapter.id));
      seen.add(chapter.id);
    }
  }
});

test('installed CLI works from a foreign cwd and detects generated index drift', async t => {
  const { fileURLToPath } = await import('node:url');
  const { spawnSync } = await import('node:child_process');
  const source = fileURLToPath(new URL('../../', import.meta.url));
  const installed = fs.mkdtempSync(path.join(os.tmpdir(), 'installed-skill-book-'));
  t.after(() => fs.rmSync(installed, { recursive: true, force: true }));
  fs.mkdirSync(path.join(installed, 'scripts'));
  for (const name of ['book', 'references', 'templates']) fs.cpSync(path.join(source, name), path.join(installed, name), { recursive: true });
  fs.copyFileSync(path.join(source, 'SKILL.md'), path.join(installed, 'SKILL.md'));
  const script = path.join(installed, 'scripts/book.mjs');
  fs.copyFileSync(path.join(source, 'scripts/book.mjs'), script);
  const run = (...args) => spawnSync(process.execPath, [script, ...args], { cwd: os.tmpdir(), encoding: 'utf8' });
  assert.equal(run('check').status, 0);
  assert.match(run('find', '箭头').stdout, /B05-C003/);
  assert.match(run('route', 'storyboard').stdout, /\$\{CLAUDE_SKILL_DIR\}\/book\//);
  assert.notEqual(run('route', 'unknown').status, 0);
  fs.appendFileSync(path.join(installed, 'book/README.md'), '\n目录漂移\n');
  assert.match(run('check').stderr, /目录未同步/);
  assert.equal(run('build').status, 0);
  assert.equal(run('check').status, 0);
});


test('rebuild replaces stale generated links after a legitimate chapter move', t => {
  const { root, catalog } = fixture(t);
  fs.writeFileSync(path.join(root, 'book/00-guide/README.md'), '[旧链接](old-location.md)');
  assert.match(validateCatalog(catalog, root).join('\n'), /链接不存在/);
  assert.deepEqual(validateCatalog(catalog, root, { rebuilding: true }), []);
});

test('design routes expose step, element and reversal guidance without loading unrelated recipes', async () => {
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'book/catalog.json'), 'utf8'));
  const ids = route => resolveReadingRoute(catalog, route).map(c => c.id);
  assert.ok(ids('step-design').includes('B04-C011'));
  for (const id of ['B05-C006', 'B05-C008', 'B05-C009']) {
    assert.ok(ids('element-design').includes(id), `element-design must include ${id}`);
  }
  const reversal = ids('linked-list-reversal');
  assert.ok(reversal.indexOf('B08-C008') < reversal.indexOf('B13-C004'));
  assert.ok(!reversal.includes('B08-C020'), 'reversal should not load BFS');
  assert.ok(searchCatalog(catalog, '空值').some(c => c.id === 'B05-C008' && c.status === 'ready'));
  assert.ok(searchCatalog(catalog, '哈希表').some(c => c.id === 'B07-C007' && c.status === 'ready'));
});

test('reversal documentation table matches a complete three-node reference execution', async () => {
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('../../book/13-examples/004-linked-list-reversal.md', import.meta.url));
  const rows = fs.readFileSync(file, 'utf8').split('\n')
    .filter(line => /^\| \d+ \| (init|compare|read|update|move|return|done) \|/.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
  const edges = { A: 'B', B: 'C', C: '∅' };
  let prev = '∅';
  let curr = 'A';
  let next = '未赋值';
  let returned = '等待返回';
  const expected = [];
  const record = operation => expected.push([
    String(expected.length), operation, prev, curr, next,
    ['A', 'B', 'C'].map(id => edges[id]).join(' / '), returned
  ]);
  record('init');
  while (true) {
    record('compare');
    if (curr === '∅') break;
    record('read'); // The teaching observation does not assign the program's next reference.
    next = edges[curr];
    record('update');
    edges[curr] = prev;
    record('update');
    prev = curr;
    record('move');
    curr = next;
    record('move');
  }
  returned = prev;
  record('return');
  record('done');
  assert.deepEqual(rows.map(row => row.slice(0, 7)), expected);
  const output = [];
  for (let id = returned; id !== '∅'; id = edges[id]) {
    assert.ok(!output.includes(id), 'reference output must not cycle');
    output.push(id);
  }
  assert.deepEqual(output, ['C', 'B', 'A']);
});

test('structure routes expose ready canvas contracts without loading other structure families', async () => {
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'book/catalog.json'), 'utf8'));
  for (const [route, required, excluded] of [
    ['tree-canvas', ['B07-C009'], ['B07-C011', 'B07-C012']],
    ['graph-canvas', ['B07-C011'], ['B07-C009', 'B07-C017']],
    ['grid-canvas', ['B07-C012', 'B07-C017'], ['B07-C009', 'B07-C011']],
    ['canvas-review', ['B11-C017'], ['B08-C020', 'B08-C026']]
  ]) {
    const chapters = resolveReadingRoute(catalog, route);
    for (const id of required) assert.ok(chapters.some(c => c.id === id && c.status === 'ready'));
    for (const id of excluded) assert.ok(!chapters.some(c => c.id === id), `${route} should not load ${id}`);
  }
  assert.ok(searchCatalog(catalog, '多重边').some(c => c.id === 'B07-C011' && c.status === 'ready'));
});

test('recursion and interruption routes expose frame ownership and exit lifecycle prerequisites', async () => {
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'book/catalog.json'), 'utf8'));
  const recursion = resolveReadingRoute(catalog, 'recursion-canvas').map(c => c.id);
  assert.ok(recursion.indexOf('B07-C001') < recursion.indexOf('B07-C016'));
  const interruption = resolveReadingRoute(catalog, 'playback-interruption').map(c => c.id);
  for (const id of ['B09-C009', 'B09-C011']) assert.ok(interruption.includes(id));
  assert.ok(interruption.indexOf('B09-C009') < interruption.indexOf('B09-C011'));
  assert.ok(!interruption.includes('B07-C009'), 'interruptions do not need tree-specific guidance');
});

test('grid and graph documentation checkpoints match independent reference models', async () => {
  const { fileURLToPath } = await import('node:url');
  const read = name => fs.readFileSync(fileURLToPath(new URL(`../../book/07-structures/${name}`, import.meta.url)), 'utf8');
  const gridRows = read('012-grid-matrix.md').split('\n')
    .filter(line => /^\| (上|右|下|左) \|/.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
  const grid = [[0, 1, 0], [0, 0, 0]];
  const expectedGrid = [['上', -1, 0], ['右', 0, 1], ['下', 1, 0], ['左', 0, -1]].map(([direction, dr, dc]) => {
    const row = dr;
    const col = dc;
    const inside = row >= 0 && row < grid.length && col >= 0 && col < grid[0].length;
    return [direction, String(dr), String(dc), String(row), String(col), String(inside),
      inside ? String(grid[row][col]) : '未读取', !inside ? '越界' : grid[row][col] === 1 ? '障碍' : '可进入'];
  });
  assert.deepEqual(gridRows, expectedGrid);

  const graphRows = read('011-graph.md').split('\n')
    .filter(line => /^\| (尚未扩展|[ABCD]) \|/.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
  const adj = { A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D'], D: ['B', 'C'], Z: [] };
  const queue = ['A'];
  const discovered = new Set(queue);
  const checkpoints = [['尚未扩展', '[A]', '{A}', 'A=null']];
  while (queue.length) {
    const node = queue.shift();
    const writes = [];
    for (const neighbor of adj[node]) {
      if (discovered.has(neighbor)) continue;
      discovered.add(neighbor);
      queue.push(neighbor);
      writes.push(`${neighbor}=${node}`);
    }
    checkpoints.push([node, `[${queue.join(',')}]`, `{${[...discovered].join(',')}}`,
      writes.length ? writes.join('，') : node === 'C' ? '无，D已发现' : '无']);
  }
  assert.deepEqual(graphRows, checkpoints);
  assert.ok(!discovered.has('Z'));
});
