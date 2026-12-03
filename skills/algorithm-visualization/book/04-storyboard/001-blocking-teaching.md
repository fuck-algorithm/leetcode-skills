# B04-C001 动画与教学层（AC-023，Blocking）：现行强约束

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：原强约束编号保持不变；执行本领域时必须核对

### 动画与教学层（AC-023，Blocking）

24. 每个 `AlgorithmStep` 必须包含 `operation`（语义动作）与 `narration`（动作 + 对象 + 实际数值 + 原因/结果）；相邻步骤的解说不得重复，且每步至少绑定一个 `anchorIds`。读取不能同时写回，判断不能同时执行后续分支，关键指针移动/出栈/返回/撤销分别成步；失败判断与终止条件不能跳过。不得设置步数上限强制合并，步数多时优先缩小合法演示样例。每帧须保留条件/公式、更新的旧值→新值、对象名称与必要数据流向，暂停或 reduced motion 下也能独立读懂。
25. 画布必须使用按稳定 ID 的 D3 data join 与 enter/update/exit 过渡；**禁止**每步 `selectAll('*').remove()` 整屏重建，禁止无 ID 重排。
26. 同一元素跨步骤必须复用同一个 `id` 与同一套坐标规则；相邻步骤至少 60% 元素位置保持不变；不得每步重新随机布局或重跑力导向。
27. 每帧最多一个 `current`（`compare` 最多两个）；焦点离开后必须转 `visited` 留痕，最终结果转 `done`/`path`。
28. 必须使用固定状态色板与固定图例（默认 `current/compare/visited/done`，用到 `path/error` 时追加）；颜色不得是唯一状态信号；禁止紫色。
29. 动效时长必须来自 `features/animation/motion.ts` 的 `MOTION` token，1x 下动画时长不超过停留时间的 55%；倍速同步缩放；跳步时先中断过渡再从当前位置继续。
30. 必须实现 `prefers-reduced-motion: reduce` 降级：JS 过渡时长归零、CSS 过渡关闭，但状态、解说、图例、代码高亮仍完整更新。
31. 画布必须常驻渲染操作徽标、步骤解说、固定图例与 2–3 个指标；`step.description` 或 `narration` 不得只写“处理中/继续”。
32. 实现画布前必须填写 `docs/ANIMATION_SPEC.md`；`npm run qa:guard` 会检查该文件、动效标记、分层节点与 reduced motion，缺失即 FAIL。
33. 栈/队列必须作为**容器**绘制：使用 `features/animation/structures.ts` 的 `createStack/createQueue` 生成 `CanvasContainer`，由 `render/containers.ts` 渲染固定槽位、占用计数（`n/capacity`）、栈底→栈顶 / 队首→队尾方向指针与空状态文案；禁止只用一排无容器节点表示栈或队列。`npm run qa:guard` 会检查 `structures.ts`、`render/containers.ts`、`.layer-containers` 与 `data-container-kind`。
34. 箭头与标注必须自解释：读取传递、写回、移动、重连、入/出容器、返回和 DP 依赖必须用箭头/有向边明确来源→目标（详见 08 §7.1.2），不能只换色或让数据凭空消失；每条 `CanvasArrow` 必须有 `text`（动作 + 对象，如“入队 3”“pop 6”）或明确的 `kind: 'pointer'`；`CanvasLabel` 必须有 `text`，解释“这是什么/下一步做什么”时补 `detail` 第二行。标签偏移必须按标签尺寸与节点半径计算；优先使用 `features/animation/layout.ts` 的 `placeLabels`，它会避开节点/容器/已放标签、按 `top→bottom→left→right` 换向并钳制在 1200×720 安全区。引导线不得压住节点、箭头或其它标签。节点文字用 `fitNodeLabel` 保证不溢出圆外；边线用 `trimSegment` 裁到节点外沿。
35. 退场元素必须可靠清理：统一使用 `render/common.ts` 的 `fadeOutAndRemove`；禁止在过渡链上直接 `.remove()`（同元素存在其它命名过渡时 d3 会静默跳过删除，快速切帧会残留透明元素）。
