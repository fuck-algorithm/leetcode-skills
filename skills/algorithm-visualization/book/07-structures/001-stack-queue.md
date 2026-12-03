# B07-C001 栈与队列容器绘制

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：栈与队列容器绘制的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.6。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.6 栈/队列容器

容器是数据结构可视化的一等公民，禁止用“一排圆点”冒充栈或队列。使用 `features/animation/structures.ts`：

```ts
const stack = createStack({
  id: 'stack',
  x: 150,
  y: 330,
  capacity: 5,               // 固定容量，槽位不随元素数量跳动
  title: '单调栈',
  items: [                   // 顺序：栈底 → 栈顶
    { id: 's0', label: '1', status: 'done' },
    { id: 's1', label: '4', status: 'current', sublabel: '待比较' }
  ]
});
// stack.nodes 交给 renderNodes，stack.containers 交给 renderContainers
```

规则：

- 栈按**栈底→栈顶**（`items[0]` 在底部），队列按**队首→队尾**（`items[0]` 在左侧）传 `items`；
- 节点 ID 跨步骤稳定：出栈只移除末尾节点，出队后其余节点左移但 ID 不变，才能看到平移过渡；
- 固定容量：`capacity` 至少 4，空容器仍要画出槽位，并显示 `空栈` / `空队列`；
- 容器必须带标题、占用计数 `n/capacity`、槽位序号；
- 栈画 `栈顶`/`栈底` 指针；非空队列画 `队首`/`队尾` 指针，空队列不画指针；
- 队列指针必须指向**占用槽位**：`队首` 指第一个占用槽位，`队尾` 指下一个可入队槽位（满队时指最后一个槽位），不能简单指向容器左右边框，否则部分占用时指针语义错误；指针从标题区垂直指向槽位，避免横穿空槽；
- 入栈/入队从容器外侧飞入，出栈/出队向容器外飞出，用 `CanvasArrow` 标出动作方向，不要凭空消失；
- 坏数据防御：实际 `items.length` 超过 `capacity` 时，渲染层自动扩槽到 `max(capacity, items.length)`，计数保持 `n/capacity` 自洽，节点不会画到容器外。
