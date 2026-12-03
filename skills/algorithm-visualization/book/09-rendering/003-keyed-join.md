# B09-C003 分层与 keyed data join

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：分层与 keyed data join的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.1。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.1 分层与 data join

```ts
// 只创建一次的分层，不要每步 remove 全部
const layer = d3.select(zoomLayerEl);
const containerLayer = layer.select<SVGGElement>('.layer-containers'); // 栈/队列容器在最底层
const nodeLayer = layer.select<SVGGElement>('.layer-nodes');
const edgeLayer = layer.select<SVGGElement>('.layer-edges');
const arrowLayer = layer.select<SVGGElement>('.layer-arrows');
const labelLayer = layer.select<SVGGElement>('.layer-labels'); // 标注最上层，不被遮挡

const nodes = nodeLayer
  .selectAll<SVGGElement, CanvasNode>('g.canvas-node')
  .data(step.frame.nodes, (d) => d.id)
  .join(
    (enter) => enter.append('g')
      .attr('class', 'canvas-node')
      .attr('data-node-id', (d) => d.id)
      .attr('transform', (d) => `translate(${d.x},${d.y})`)
      .attr('opacity', 0)
      .call((g) => g.append('circle'))
      .call((g) => g.append('text').attr('class', 'node-label')),
    (update) => update,
    (exit) => fadeOutAndRemove(exit, timing)
  );
```

关键点：

- `key = d.id`，没有稳定 ID 就没有平滑移动。
- `interrupt()` 在每次新步骤开始时对三个选择集调用，防止过渡排队。
- `enter` 与 `update` 合并后统一做位置过渡；只对 `enter` 做缩放/透明度入场。
- 不要用 `selectAll('*').remove()` 重建；它会销毁过渡、导致闪烁和缩放跳动。
- 退场不要直接 `transition().remove()`：同一元素上若还有 `move/fade/label` 等命名过渡，d3 的 remove 会因 `__transition` 里仍有别的 id 而静默跳过，快速切帧/切解法后会残留透明元素。统一用 `render/common.ts` 的 `fadeOutAndRemove`（在 `end` 回调里自行 `remove()`）；元素在退场途中又重新出现时，先 `interrupt('exit')`。
