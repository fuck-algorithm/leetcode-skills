# B09-C004 节点状态与更新

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：节点状态与更新的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.2。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.2 节点的状态与更新

```ts
nodes
  .attr('data-status', (d) => normalizeNodeStatus(d))
  .classed('is-null', (d) => d.kind === 'null');

nodes.transition('move')
  .duration(updateMs)
  .ease(d3.easeCubicOut)
  .attr('transform', (d) => `translate(${d.x},${d.y})`)
  .attr('opacity', 1);

nodes.select('circle')
  .transition('radius')
  .duration(updateMs)
  .attr('r', (d) => d.radius ?? 24);
```

- 颜色交给 CSS 类（`.node--current` 等），D3 只切类名；这样 reduced-motion 可以在 CSS 层整体关闭过渡。
- 文本标签用 `.text()` 更新，位置随父级 `g` 自动移动。
- 节点文字必须留在圆内：用 `fitNodeLabel(text, radius)`（`features/animation/layout.ts`）先 12px → 9px 缩小，仍超宽再截断加 `…`；完整文字写进 SVG `<title>` 和 `aria-label`，截断不丢信息。
- 入场是 0.6 → 1.0 的半径缩放（220ms），退场是 1.0 → 0.6 + 淡出（180ms）；已在画布上的节点只做 `updateMs` 半径更新，两类过渡用不同 transition 名，避免互相抢占。
