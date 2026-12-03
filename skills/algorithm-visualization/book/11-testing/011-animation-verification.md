# B11-C011 动画自动化验证与视觉审查

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：动画自动化验证与视觉审查的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) 11. 自动化验证建议。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 11. 自动化验证建议

### 11.1 纯函数单测（必须）

- `normalizeNodeStatus`：`highlight → current`，显式 `status` 优先。
- `resolveLegend`：默认图例固定；显式图例原样返回；`path/error` 自动追加。
- `deriveMetrics`：显式指标优先；否则统计节点/进行中/已访问。
- `motionDuration`：reduced motion 返回 0；倍速缩放；下限保护。
- `solutionRegistry`：逐个解法检查步骤 ID 唯一、所有 `edge.from/to`、`label.targetId` 指向存在的节点、`operation` 非空。
- 为每种真实算法补语义断言：read 不提前写回；compare 后才分支；未命中后才插入；移动不跳索引；每次 pop/撤销有快照；终止帧结果与实际算法一致。不要只测步数。
- 检查快照深拷贝互不污染、相邻解说不重复、箭头 text/kind 和方向正确。自动测试不能代替逐帧可读性审查。

### 11.2 E2E 断言（复用 16 条必过集合）

- 首屏：`operation-badge`、`step-narration`、`canvas-legend` 可见。
- 步进：解说文本变化、`data-operation` 变化、存在 `[data-status="current"]` 节点。
- 缩放：缩放层 transform 变化，画布层次不被破坏。
- 跳步/重置：当前步、解说、徽标三者一致。

### 11.3 视觉审查

- 1x 录屏完整播放，检查节奏。
- 相邻步骤截图叠加，检查位置稳定性。
- 1920×1080 与 1366×768 各看一次，确认单屏与字号。
