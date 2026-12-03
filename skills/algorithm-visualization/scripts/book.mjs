#!/usr/bin/env node
/** Metadata-only discovery and integrity checks for the skill's book. No dependencies. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(file, 'utf8');
const safePath = value => typeof value === 'string' && /^book\/[a-z0-9/_-]+\.md$/.test(value) && !value.includes('..');
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}

export function validateCatalog(catalog, root = ROOT, { rebuilding = false } = {}) {
  const errors = [];
  const fail = message => errors.push(message);
  if (catalog?.schemaVersion !== 1 || !Array.isArray(catalog.volumes) ||
      !Array.isArray(catalog.chapters) || !Array.isArray(catalog.routes) || !Array.isArray(catalog.legacy)) {
    return ['catalog.json 结构错误：需要 schemaVersion=1、volumes、chapters、routes、legacy'];
  }
  const volumes = new Map();
  for (const volume of catalog.volumes) {
    if (!/^B\d{2}$/.test(volume.id ?? '') || volumes.has(volume.id)) fail(`分卷 ID 非法或重复：${volume.id}`);
    if (!/^book\/[a-z0-9-]+$/.test(volume.directory ?? '')) fail(`分卷安全路径非法：${volume.directory}`);
    if (!volume.title || !volume.summary) fail(`分卷缺少标题/摘要：${volume.id}`);
    volumes.set(volume.id, volume);
  }
  const chapters = new Map();
  const paths = new Set();
  for (const chapter of catalog.chapters) {
    if (chapters.has(chapter.id)) fail(`章节 ID 重复：${chapter.id}`);
    chapters.set(chapter.id, chapter);
    if (!/^B\d{2}-C\d{3}$/.test(chapter.id ?? '') || !String(chapter.id).startsWith(`${chapter.volume}-`)) fail(`章节 ID 非法：${chapter.id}`);
    const volume = volumes.get(chapter.volume);
    if (!volume) fail(`分卷不存在：${chapter.volume}`);
    if (!chapter.title || !chapter.summary || !Array.isArray(chapter.tags) || !Array.isArray(chapter.dependsOn)) fail(`章节元数据缺失：${chapter.id}`);
    if (!['ready', 'planned'].includes(chapter.status)) fail(`章节状态非法：${chapter.id}`);
    if (chapter.status === 'planned') {
      if (chapter.path !== null) fail(`planned 章节 path 必须为 null：${chapter.id}`);
      continue;
    }
    if (!safePath(chapter.path)) { fail(`章节安全路径非法：${chapter.path}`); continue; }
    if (volume && !chapter.path.startsWith(`${volume.directory}/`)) fail(`章节不在所属分卷：${chapter.id}`);
    if (paths.has(chapter.path)) fail(`章节路径重复：${chapter.path}`);
    paths.add(chapter.path);
    const file = path.join(root, chapter.path);
    if (!fs.existsSync(file)) { fail(`章节文件不存在：${chapter.path}`); continue; }
    if (!read(file).startsWith(`# ${chapter.id} `)) fail(`章节标题必须带稳定 ID：${chapter.path}`);
    if (read(file).split('\n').length > 350) fail(`章节超过 350 行，请拆分：${chapter.id}`);
  }
  for (const chapter of catalog.chapters) {
    for (const id of chapter.dependsOn ?? []) {
      const dependency = chapters.get(id);
      if (!dependency) fail(`依赖不存在：${chapter.id} → ${id}`);
      else if (chapter.status === 'ready' && dependency.status !== 'ready') fail(`ready 依赖 planned：${chapter.id} → ${id}`);
    }
  }
  const visited = new Set(), visiting = new Set();
  function visit(id) {
    if (visiting.has(id)) { fail(`章节循环依赖：${id}`); return; }
    if (visited.has(id) || !chapters.has(id)) return;
    visiting.add(id);
    for (const dep of chapters.get(id).dependsOn ?? []) visit(dep);
    visiting.delete(id); visited.add(id);
  }
  for (const id of chapters.keys()) visit(id);
  const routeIds = new Set();
  for (const route of catalog.routes) {
    if (!route.id || routeIds.has(route.id)) fail(`路线 ID 重复或缺失：${route.id}`);
    routeIds.add(route.id);
    if (!route.title || !Array.isArray(route.chapters) || !route.chapters.length) fail(`路线结构错误：${route.id}`);
    for (const id of route.chapters ?? []) {
      if (!chapters.has(id)) fail(`路线章节不存在：${route.id} → ${id}`);
      else if (chapters.get(id).status !== 'ready') fail(`路线不能读取 planned：${route.id} → ${id}`);
    }
  }
  for (const alias of catalog.legacy) {
    if (!/^references\/[a-z0-9-]+\.md$/.test(alias.path ?? '') || !fs.existsSync(path.join(root, alias.path))) fail(`兼容导航不存在或路径非法：${alias.path}`);
    for (const id of alias.chapters ?? []) if (!chapters.has(id)) fail(`兼容映射章节不存在：${id}`);
  }
  const generatedPaths = new Set(Object.keys(renderIndexes(catalog)).map(file => path.resolve(root, file)));
  const markdownFiles = [...walk(path.join(root, 'book')), ...walk(path.join(root, 'references')), path.join(root, 'SKILL.md')]
    .filter(file => file.endsWith('.md') && fs.existsSync(file));
  for (const file of markdownFiles) {
    const relative = path.relative(root, file).split(path.sep).join('/');
    if (relative.startsWith('book/') && path.basename(file) !== 'README.md' && !paths.has(relative)) fail(`未登记的章节文件：${relative}`);
    // build will replace generated indexes; do not reject stale links before regeneration.
    if (rebuilding && generatedPaths.has(path.resolve(file))) continue;
    // Only local Markdown links, excluding code fences and inline code examples.
    const text = read(file).replace(/^```[^\n]*\n[\s\S]*?^```/gm, '').replace(/`[^`\n]+`/g, '');
    for (const match of text.matchAll(/\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
      const href = match[1];
      if (/^(?:https?:|mailto:|#)/.test(href)) continue;
      const target = path.resolve(path.dirname(file), decodeURIComponent(href.split('#')[0]));
      if (!target.startsWith(`${root}${path.sep}`) || (!fs.existsSync(target) && !generatedPaths.has(target))) fail(`链接不存在或越界：${relative} → ${href}`);
    }
  }
  return errors;
}

export function searchCatalog(catalog, query) {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  return catalog.chapters.filter(chapter => {
    const metadata = [chapter.id, chapter.title, chapter.summary, ...chapter.tags].join(' ').toLocaleLowerCase();
    return terms.every(term => metadata.includes(term));
  });
}

export function resolveReadingRoute(catalog, routeId) {
  const route = catalog.routes.find(item => item.id === routeId);
  if (!route) throw new Error(`未知阅读路线：${routeId}`);
  const byId = new Map(catalog.chapters.map(chapter => [chapter.id, chapter]));
  const result = [], visited = new Set(), visiting = new Set();
  function visit(id) {
    if (visiting.has(id)) throw new Error(`循环依赖：${id}`);
    if (visited.has(id)) return;
    const chapter = byId.get(id);
    if (!chapter || chapter.status !== 'ready') throw new Error(`不可读取的章节：${id}`);
    visiting.add(id);
    for (const dep of chapter.dependsOn) visit(dep);
    visiting.delete(id); visited.add(id); result.push(chapter);
  }
  for (const id of route.chapters) visit(id);
  return result;
}

export function renderIndexes(catalog) {
  const ready = catalog.chapters.filter(c => c.status === 'ready').length;
  const result = {};
  const lines = [
    `# ${catalog.title}`, '',
    '> 本页和各卷 README 由 catalog.json 生成；修改目录后执行 `node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" build`。', '',
    `当前 ${catalog.volumes.length} 卷，${ready} 章已有正文，${catalog.chapters.length - ready} 章规划中。ready 表示已有可执行基线，不表示该专题已穷尽；planned 不是现行规范。`, '',
    '## 从这里开始', '',
    ...['B00-C001', 'B00-C002', 'B00-C003', 'B00-C004'].flatMap(id => {
      const chapter = catalog.chapters.find(item => item.id === id && item.status === 'ready');
      return chapter ? [`- [${chapter.title}](${path.posix.relative('book', chapter.path)})`] : [];
    }), '',
    '## 树型总目录', '',
    '全书只在这里列卷；每卷再列章。禁止为查一章而顺序读取全书。', ''
  ];
  for (const volume of catalog.volumes) {
    const chapters = catalog.chapters.filter(c => c.volume === volume.id);
    const n = chapters.filter(c => c.status === 'ready').length;
    lines.push(`- **[${volume.id} ${volume.title}](${path.posix.relative('book', volume.directory)}/README.md)** — ${volume.summary}（${n} 已有 / ${chapters.length - n} 规划）`);
    const index = [`# ${volume.id} ${volume.title}`, '', '[返回全书目录](../README.md)', '', volume.summary, '', '## 章节树', ''];
    for (const chapter of chapters) {
      const label = `${chapter.id} ${chapter.title}`;
      index.push(chapter.status === 'ready'
        ? `- [${label}](${path.posix.relative(volume.directory, chapter.path)}) — ${chapter.summary}`
        : `- ${label} **[规划中，无正文]** — ${chapter.summary}`);
    }
    index.push('', '## 定位与阅读', '', '先按目录或检索命中章节，再读取其前置依赖。planned 条目只用于排期，不得据此宣称功能或规范已经实现。', '');
    result[`${volume.directory}/README.md`] = index.join('\n');
  }
  lines.push('', '## 任务阅读路线', '', '路线只展开必需章节；前置依赖自动去重。输出是路径列表，不会自动加载正文。', '', '```bash',
    'node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" route new-project',
    'node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" route storyboard',
    'node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" find "箭头"', '```', '');
  for (const route of catalog.routes) lines.push(`- \`${route.id}\`：${route.title}（${route.chapters.length} 个直接入口，另含前置依赖）`);
  lines.push('', '## 兼容旧目录', '', '原 references 文件只保留定位导航，不再维护第二份正文；旧节号可在导航页查到新章节。', '');
  for (const alias of catalog.legacy) lines.push(`- [${alias.path}](${path.posix.relative('book', alias.path)})`);
  lines.push('', '## 维护命令', '', '```bash',
    'node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" build   # 更新总目录和分卷目录',
    'node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" check   # ID/路径/依赖/孤儿章节/链接/目录同步',
    '```', '');
  result['book/README.md'] = lines.join('\n');
  return result;
}

function main() {
  const [command = 'help', ...args] = process.argv.slice(2);
  if (command === 'help' || command === '--help') {
    console.log('book.mjs check | build | find <关键词...> | route <路线ID> | show <章节ID>');
    return;
  }
  const catalog = JSON.parse(read(path.join(ROOT, 'book/catalog.json')));
  if (command === 'check' || command === 'build') {
    const errors = validateCatalog(catalog, ROOT, { rebuilding: command === 'build' });
    if (errors.length) throw new Error(errors.join('\n'));
    for (const [relative, content] of Object.entries(renderIndexes(catalog))) {
      const file = path.join(ROOT, relative);
      if (command === 'build') { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content); }
      else if (!fs.existsSync(file) || read(file) !== content) throw new Error(`目录未同步：${relative}，请运行 book.mjs build`);
    }
    console.log(`Book ${command}: ${catalog.volumes.length} volumes, ${catalog.chapters.length} chapters; OK`);
    return;
  }
  let chapters;
  if (command === 'find') {
    if (!args.length) throw new Error('find 需要关键词');
    chapters = searchCatalog(catalog, args.join(' '));
  } else if (command === 'route') chapters = resolveReadingRoute(catalog, args[0]);
  else if (command === 'show') {
    chapters = catalog.chapters.filter(chapter => chapter.id === args[0]);
    if (!chapters.length) throw new Error(`未知章节：${args[0]}`);
  } else throw new Error(`未知命令：${command}`);
  for (const chapter of chapters) {
    console.log(`${chapter.id} [${chapter.status}] ${chapter.title}\n  ${chapter.summary}\n  ${chapter.path ? '${CLAUDE_SKILL_DIR}/' + chapter.path : '规划中，无正文'}\n  前置：${chapter.dependsOn.join(', ') || '无'}`);
  }
  if (!chapters.length) console.log('未命中；尝试同义词或查看 book/README.md 的分卷目录。');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(`[book] ${error.message}`); process.exitCode = 1; }
}
