# B09-C001 动画步骤与画布数据契约

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：动画步骤与画布数据契约的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) 1. 步骤数据契约。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 1. 步骤数据契约

生成项目使用 `templates/types.ts`，动画相关字段如下（可选字段保证向后兼容）：

```ts
type NodeStatus = 'idle' | 'current' | 'compare' | 'visited' | 'done' | 'path' | 'error';
type EdgeStatus = 'idle' | 'active' | 'visited' | 'path' | 'error';
type StepOperation =
  | 'init' | 'read' | 'compare' | 'calculate' | 'update' | 'swap' | 'move' | 'insert' | 'remove'
  | 'visit' | 'match' | 'push' | 'pop' | 'enqueue' | 'dequeue'
  | 'recurse' | 'return' | 'done';

interface CanvasNode {
  id: string;            // 全解法唯一，跨步骤不变
  label: string;
  x: number; y: number;  // 逻辑坐标，建议 1200x720 画布
  kind?: 'normal' | 'null' | 'highlight'; // 旧字段，保留兼容
  status?: NodeStatus;   // 新字段，优先于 kind
  badge?: string;        // 节点上方的小标签，如索引 i/j、深度、指针名
  radius?: number;       // 默认 24
}

interface CanvasEdge {
  id: string; from: string; to: string; label?: string;
  status?: EdgeStatus;
  directed?: boolean;
}

interface CanvasArrow {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
  text?: string;
  kind?: 'flow' | 'transfer' | 'return' | 'pointer';
}

interface CanvasFrame {
  nodes: CanvasNode[]; edges: CanvasEdge[]; arrows: CanvasArrow[];
  labels: CanvasLabel[]; notes: string[];
  legend?: LegendItem[];   // 不填则使用固定四色图例
  metrics?: MetricItem[];  // 不填则自动统计节点/进行中/已访问
}

interface AlgorithmStep {
  id: number; title: string; description: string;
  operation?: StepOperation; // 步骤操作徽标
  narration?: string;        // 面向观众的一句话解说，缺省用 description
  binding: StepBinding;
  frame: CanvasFrame;
}
```

**硬性要求**

- `description` 必须是完整可读的句子，不能写“处理中”“继续”。
- `narration` 用“因为/所以”解释**为什么这一步这样做**，而不是复述画面。
- 同一道题的所有步骤共用一套 `legend`（不填则用默认四色图例），避免图例跳动。
- `nodes` 只能包含**当前帧仍然存在**的元素；被删除的元素不要留在数组里，交给退出动画。
