# B09-C005 边的裁剪与更新

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：边的裁剪与更新的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.3。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.3 边的更新

```ts
const nodeById = new Map(step.frame.nodes.map((n) => [n.id, n]));

// trimSegment：从圆心连线裁到两个节点的外沿，并留 2px 间隙。
const geometry = trimSegment(from, to, nodeRadius(from), nodeRadius(to));

edges.select('line')
  .transition('edge')
  .duration(updateMs)
  .attr('x1', geometry.from.x)
  .attr('y1', geometry.from.y)
  .attr('x2', geometry.to.x)
  .attr('y2', geometry.to.y);
```

- 端点缺失的边直接过滤掉，不要画到 `(0,0)`。
- 线的两端要裁到节点外沿（`features/animation/layout.ts` 的 `trimSegment`），不要从圆心画到圆心：否则线头和箭头会被节点圆盖住，看起来像“穿模”。
- 两节点相切或重叠时 `trimSegment` 返回 `null`，该边不渲染；不要硬画一条零长度线。
- 有向边用 `marker-end`；无向边不加箭头。
- 边标签位置取裁剪后线段的中点，并在节点移动时同步过渡。
