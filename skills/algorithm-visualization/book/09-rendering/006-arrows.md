# B09-C006 箭头路径、动效与文字

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：箭头路径、动效与文字的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.4。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.4 箭头“生长”动画与文字

箭头统一用 `<path>`，配 `pathLength=1`，这样无论直线、曲线都能用同一套 dash 生长动画：

```ts
function arrowPath(arrow: CanvasArrow): string {
  const { from, to, curve = 0 } = arrow;
  if (Math.abs(curve) < 0.5) return `M${from.x},${from.y} L${to.x},${to.y}`;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  // curve 为正负时向两侧弯，控制点偏移 curve * 2，视觉弯曲量约等于 curve
  const cx = (from.x + to.x) / 2 + (-dy / len) * curve * 2;
  const cy = (from.y + to.y) / 2 + (dx / len) * curve * 2;
  return `M${from.x},${from.y} Q${cx},${cy} ${to.x},${to.y}`;
}

const path = enter.append('path')
  .attr('class', 'arrow-line')
  .attr('fill', 'none')
  .attr('pathLength', 1);

if (!reducedMotion) {
  path
    .attr('stroke-dasharray', '1 1')
    .attr('stroke-dashoffset', 1)
    .transition('draw')
    .duration(arrowMs)
    .ease(d3.easeCubicOut)
    .attr('stroke-dashoffset', 0);
}
```

箭头文字不是可选装饰。每条箭头至少满足其一：

- 有 `text`：写清“动作 + 对象”，例如 `push 4`、`dequeue A`、`返回 9`；
- 有明确 `kind: 'pointer'`：纯指针箭头（如 `next`、`parent`）。

文字贴着曲线定位，可用 `labelPosition`（0=起点，1=终点）与 `labelOffset` 微调，避免压住节点：

```ts
function arrowLabelPoint(arrow: CanvasArrow): { x: number; y: number } {
  const t = clamp(arrow.labelPosition ?? 0.5, 0, 1);
  // 直线取线性插值；曲线用二次贝塞尔公式，保证文字落在弧线上
}
```

CSS 用 `paint-order: stroke` + 与背景同色的粗描边给文字做光晕，跨过网格/线条时仍可读。

更新同 ID 箭头时只过渡 `d`，不要重复生长；坐标变化大时（换了布局）才重新播放生长。
