# B09-C007 标注尺寸、定位与避让

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：标注尺寸、定位与避让的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.5。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.5 标注（CanvasLabel）：解释“这是什么/下一步做什么”

标注是教学层，不是装饰。约定：

- `text` 一行讲清对象（`栈顶`、`当前和`、`窗口 [l, r]`）；
- `detail` 第二行讲动作或原因（`下一步弹出`、`保存累计结果`）；
- `variant: 'pointer'` 时画引导线指向目标节点；`callout` 只做带底色的说明卡；
- `tone` 只用 `neutral / accent / warning`，不要引入新色系。

偏移必须按**标签实际尺寸 + 节点半径 + 间距**计算，不能写死 60/80px。模板已提供 `placeLabels()`（`features/animation/layout.ts`），不要在每个解法里手写偏移：

```ts
const placements = placeLabels(
  step.frame.labels,
  new Map(step.frame.nodes.map((node) => [node.id, node])),
  { containers: step.frame.containers ?? [] }
);
// placements.get(label.id) → { x, y, width, height, position, leader }
```

布局规则（顺序固定，保证同一帧重复渲染结果一致）：

1. 先按 `label.position` 计算候选；
2. 若与已放标签、任何节点圆、容器框冲突，依次尝试 `top → bottom → left → right`；
3. 找到零重叠候选立即采用；全部冲突时选重叠面积最小的，标签不能被丢弃；
4. 标签框钳制在逻辑画布 `1200×720` 的安全区内（边距 8px），避免贴边被裁；
5. 引导线沿“标签中心 → 节点中心”方向，从标签框边缘连到节点外沿；标签被换向或钳制后仍然正确，不要按 `position` 写死上下端点。

标签层必须位于节点、箭头之上。同一目标不要同时放容器指针（如“队首”）和重复语义的标注，选一种表达。
