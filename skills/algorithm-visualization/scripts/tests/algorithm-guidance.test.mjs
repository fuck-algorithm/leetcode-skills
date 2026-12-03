import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolveReadingRoute, searchCatalog } from '../book.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const catalog = JSON.parse(fs.readFileSync(`${root}book/catalog.json`, 'utf8'));
const readChapter = id => fs.readFileSync(`${root}${catalog.chapters.find(c => c.id === id).path}`, 'utf8');

// Routing must stay selective: selecting a family is not permission to load every recipe.
test('algorithm variant routes expose real recipes and preserve independent family selection', () => {
  for (const [route, ids] of [
    ['solution-design', ['B08-C033']],
    ['array-recipes', ['B08-C003', 'B08-C006', 'B08-C007']],
    ['sorting-recipes', ['B08-C013']],
    ['traversal-recipes', ['B08-C017', 'B08-C019', 'B08-C020']],
    ['shortest-path-recipes', ['B08-C022']],
    ['knapsack-recipes', ['B08-C027']],
    ['interval-recipes', ['B08-C029']]
  ]) {
    const chapters = resolveReadingRoute(catalog, route);
    for (const id of ids) assert.ok(chapters.some(c => c.id === id && c.status === 'ready'), `${route}: ${id}`);
    if (route !== 'knapsack-recipes') assert.ok(!chapters.some(c => c.id === 'B08-C027'));
  }
  assert.ok(searchCatalog(catalog, 'Dijkstra').some(c => c.id === 'B08-C022' && c.status === 'ready'));
});

function tableRows(id, pattern) {
  return readChapter(id).split('\n').filter(line => pattern.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
}

test('two-pointer and prefix-frequency example checkpoints match reference execution', () => {
  const pairRows = tableRows('B08-C003', /^\| \d+ \|/);
  const a = [1, 2, 4, 6];
  let left = 0;
  let right = a.length - 1;
  const pairs = [];
  while (left < right) {
    const sum = a[left] + a[right];
    pairs.push([String(pairs.length), String(left), String(right), String(a[left]), String(a[right]),
      String(sum), sum === 8 ? '=' : sum < 8 ? '<' : '>',
      sum === 8 ? `返回[${left},${right}]` : sum < 8 ? `l:${left}→${left + 1}` : `r:${right}→${right - 1}`]);
    if (sum === 8) break;
    if (sum < 8) left += 1;
    else right -= 1;
  }
  assert.deepEqual(pairRows, pairs);

  const freqRows = tableRows('B08-C006', /^\| \d+ \|/);
  const freq = new Map([[0, 1]]);
  let prefix = 0;
  let ans = 0;
  const checkpoints = [1, -1, 1].map((value, i) => {
    prefix += value;
    const key = prefix - 1;
    const contribution = freq.get(key) ?? 0;
    ans += contribution;
    freq.set(prefix, (freq.get(prefix) ?? 0) + 1);
    return [i, value, prefix, key, contribution, ans, freq.get(prefix)].map(String);
  });
  assert.deepEqual(freqRows, checkpoints);
  let brute = 0;
  const values = [1, -1, 1];
  for (let l = 0; l < values.length; l += 1) {
    let sum = 0;
    for (let r = l; r < values.length; r += 1) {
      sum += values[r];
      if (sum === 1) brute += 1;
    }
  }
  assert.equal(ans, brute);
});

test('knapsack example distinguishes old-row and current-row dependencies', () => {
  const rows = tableRows('B08-C027', /^\| (0\/1|完全) \|/);
  const expected = ['0/1', '完全'].map(kind => {
    const dp = Array(5).fill(0);
    const capacities = kind === '0/1' ? [4, 3, 2] : [2, 3, 4];
    let sourceAtFour;
    for (const c of capacities) {
      if (c === 4) sourceAtFour = dp[c - 2];
      dp[c] = Math.max(dp[c], dp[c - 2] + 3);
    }
    assert.equal(dp[4], kind === '0/1' ? 3 : 6);
    return [kind, capacities.join(','), ...dp.slice(2).map(String),
      kind === '0/1' ? `上一轮${sourceAtFour}，不可复用` : `本轮${sourceAtFour}，再用一份`];
  });
  assert.deepEqual(rows, expected);
});

test('Dijkstra example retains stale candidate identity and does not expand it', () => {
  const rows = tableRows('B08-C022', /^\| \(\d+,[ABC]\) \|/);
  const edges = { A: [['B', 5], ['C', 1]], B: [], C: [['B', 1]] };
  const dist = { A: 0, B: Infinity, C: Infinity };
  const parent = {};
  const pending = [[0, 'A']];
  const checkpoints = [];
  const expansions = [];
  while (pending.length) {
    pending.sort((a, b) => a[0] - b[0]);
    const [d, u] = pending.shift();
    const stale = d !== dist[u];
    const writes = [];
    if (!stale) {
      expansions.push(u);
      for (const [v, weight] of edges[u]) {
        const candidate = d + weight;
        if (candidate >= dist[v]) continue;
        writes.push(`${v}:${dist[v] === Infinity ? '∞' : dist[v]}→${candidate}`);
        dist[v] = candidate;
        parent[v] = u;
        pending.push([candidate, v]);
      }
    }
    const sorted = [...pending].sort((a, b) => a[0] - b[0]);
    checkpoints.push([`(${d},${u})`, stale ? `过期，${d}!=${dist[u]}` : '有效',
      writes.join('；') || '无', String(dist.B), String(dist.C),
      sorted.map(([cost, node]) => `(${cost},${node})`).join(',') || '空']);
  }
  assert.deepEqual(rows, checkpoints);
  assert.deepEqual(expansions, ['A', 'C', 'B']);
  assert.equal(parent.B, 'C');
  assert.equal(dist.B, 2);
});

test('traversal identity sequences reflect visit timing, not arrival timing', () => {
  const rows = tableRows('B08-C017', /^\| (前序|中序|后序|层序) \| [ABCD](,[ABCD])+ \|$/);
  const children = { A: ['B', 'C'], B: [null, 'D'], C: [null, null], D: [null, null] };
  const walk = (node, order, result) => {
    if (!node) return;
    if (order === '前序') result.push(node);
    walk(children[node][0], order, result);
    if (order === '中序') result.push(node);
    walk(children[node][1], order, result);
    if (order === '后序') result.push(node);
  };
  const expected = ['前序', '中序', '后序'].map(order => {
    const out = [];
    walk('A', order, out);
    return [order, out.join(',')];
  });
  const queue = ['A'];
  const out = [];
  while (queue.length) {
    const node = queue.shift();
    out.push(node);
    queue.push(...children[node].filter(Boolean));
  }
  expected.push(['层序', out.join(',')]);
  assert.deepEqual(rows, expected);
});

test('interval scheduling example preserves rejection state and touching endpoints', () => {
  const rows = tableRows('B08-C029', /^\| [ABCD] \|/);
  const intervals = [['A', 1, 3], ['B', 2, 4], ['C', 3, 5], ['D', 5, 6]];
  let end = null;
  const chosen = [];
  const checkpoints = intervals.map(([id, start, finish]) => {
    const accepted = end === null || start >= end;
    const condition = end === null ? '首项无冲突' : `${start}>=${end}为${accepted}`;
    if (accepted) {
      chosen.push(id);
      end = finish;
    }
    return [id, String(start), String(finish), condition, accepted ? '接受' : '拒绝', String(end)];
  });
  assert.deepEqual(rows, checkpoints);
  assert.deepEqual(chosen, ['A', 'C', 'D']);
});
