# 算法可视化规范书

> 本页和各卷 README 由 catalog.json 生成；修改目录后执行 `node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" build`。

当前 16 卷，113 章已有正文，75 章规划中。ready 表示已有可执行基线，不表示该专题已穷尽；planned 不是现行规范。

## 从这里开始

- [阅读协议与任务路由](00-foundations/001-reading-protocol.md)
- [全书架构与百万字扩容方案](00-foundations/002-architecture.md)
- [章节编写、规则归属与变更流程](00-foundations/003-authoring.md)
- [新章节模板](00-foundations/004-chapter-template.md)

## 树型总目录

全书只在这里列卷；每卷再列章。禁止为查一章而顺序读取全书。

- **[B00 总论与编写治理](00-foundations/README.md)** — 阅读协议、全书架构、规则归属与扩写方法（4 已有 / 2 规划）
- **[B01 产品与交互契约](01-product/README.md)** — 页面、题目、输入、播放、代码和多解法的产品约定（10 已有 / 5 规划）
- **[B02 执行流程与渐进交付](02-delivery/README.md)** — 从需求获取到分阶段实现、验收和交付（3 已有 / 3 规划）
- **[B03 题目数据与输入模型](03-data/README.md)** — 数据来源、清洗、缓存、合法输入与复现样例（4 已有 / 7 规划）
- **[B04 教学设计与分镜](04-storyboard/README.md)** — 观察状态、因果拆步、解说、代码同步和认知负荷（9 已有 / 2 规划）
- **[B05 画布视觉语言](05-visual-language/README.md)** — 元素语义、箭头流向、状态图例、标注与信息层级（9 已有 / 0 规划）
- **[B06 空间布局与可读性](06-layout/README.md)** — 单屏预算、坐标、响应式、字号与镜头（15 已有 / 1 规划）
- **[B07 数据结构绘制](07-structures/README.md)** — 数组、链表、树图、容器与复合结构的绘图契约（9 已有 / 9 规划）
- **[B08 算法族演示配方](08-algorithms/README.md)** — 逐类算法的拆步顺序、分支与动画表达（18 已有 / 15 规划）
- **[B09 动画与渲染实现](09-rendering/README.md)** — 快照契约、D3 分层、动效、退场与降级（10 已有 / 2 规划）
- **[B10 工程架构与状态管理](10-engineering/README.md)** — 组件边界、类型、播放器状态和可维护性（1 已有 / 6 规划）
- **[B11 测试、质量与验收](11-testing/README.md)** — 测试分层、质量门禁、AC/E2E、证据与失败闭环（14 已有 / 3 规划）
- **[B12 仓库展示与发布运维](12-publishing/README.md)** — 双语文档、元数据、部署、资源与故障恢复（1 已有 / 5 规划）
- **[B13 完整案例与反例库](13-examples/README.md)** — 端到端教学案例、分镜样例、错误诊断与修正（4 已有 / 5 规划）
- **[B14 性能、无障碍与规模化](14-advanced/README.md)** — 大输入、资源预算、键盘与辅助技术、跨平台（0 已有 / 7 规划）
- **[B15 附录与追踪表](15-appendix/README.md)** — 术语、验收索引、规则变更及兼容性追踪（2 已有 / 3 规划）

## 任务阅读路线

路线只展开必需章节；前置依赖自动去重。输出是路径列表，不会自动加载正文。

```bash
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" route new-project
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" route storyboard
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" find "箭头"
```

- `new-project`：新建项目：基线、产品、数据与执行流程（12 个直接入口，另含前置依赖）
- `storyboard`：分镜规划：因果链、解说、算法配方与案例（12 个直接入口，另含前置依赖）
- `canvas`：画布设计：元素、数据流、图例、布局与实际字号（18 个直接入口，另含前置依赖）
- `rendering`：动画实现：数据契约、分层渲染与降级（15 个直接入口，另含前置依赖）
- `testing`：测试验收：门禁、用例、证据与失败闭环（11 个直接入口，另含前置依赖）
- `data`：题目获取、缓存和故障排查（5 个直接入口，另含前置依赖）
- `publishing`：仓库展示、发布与最终交付（6 个直接入口，另含前置依赖）
- `authoring`：扩写本书：组织、写作、目录和兼容（4 个直接入口，另含前置依赖）
- `examples`：两数之和：完整交付和细分哈希分镜（4 个直接入口，另含前置依赖）
- `detailed-animation`：逐专题细化动画：100项操作/示例/验证检查点（20 个直接入口，另含前置依赖）
- `animation-checklist`：100条动画设计检查点与实现证据索引（1 个直接入口，另含前置依赖）
- `step-design`：专项拆步：事件抽取、原子操作与失败路径审查（2 个直接入口，另含前置依赖）
- `element-design`：专项元素设计：字典、生命周期、空值与结果（3 个直接入口，另含前置依赖）
- `linked-list-reversal`：链表反转：结构、重连配方与完整逐帧案例（1 个直接入口，另含前置依赖）
- `tree-canvas`：树画布：身份、左右空子树与辅助引用（1 个直接入口，另含前置依赖）
- `graph-canvas`：图画布：边身份、权值与发现/扩展（1 个直接入口，另含前置依赖）
- `grid-canvas`：网格与DP画布：行列、边界、依赖和版本（2 个直接入口，另含前置依赖）
- `canvas-review`：画布审查：语义、测量、遮挡与非顺序操作（1 个直接入口，另含前置依赖）
- `recursion-canvas`：递归画布：调用帧、返回接收与共享状态（1 个直接入口，另含前置依赖）
- `playback-interruption`：动画压力场景：中断、跳步、退场重入与模式切换（2 个直接入口，另含前置依赖）
- `solution-design`：解法选型：题意前提、变体开关与语义对照（1 个直接入口，另含前置依赖）
- `array-recipes`：数组配方：双指针、前缀差分与哈希（3 个直接入口，另含前置依赖）
- `sorting-recipes`：排序配方：冒泡、选择与插入的不同事件（1 个直接入口，另含前置依赖）
- `traversal-recipes`：遍历配方：树序、DFS与BFS（3 个直接入口，另含前置依赖）
- `shortest-path-recipes`：最短路配方：权值前提、松弛与过期候选（1 个直接入口，另含前置依赖）
- `knapsack-recipes`：背包配方：复用、方向、目标与计数（1 个直接入口，另含前置依赖）
- `interval-recipes`：区间配方：调度、合并与覆盖（1 个直接入口，另含前置依赖）

## 兼容旧目录

原 references 文件只保留定位导航，不再维护第二份正文；旧节号可在导航页查到新章节。

- [references/01-quality-targets.md](../references/01-quality-targets.md)
- [references/02-website-requirements-catalog.md](../references/02-website-requirements-catalog.md)
- [references/03-testing-and-acceptance-standard.md](../references/03-testing-and-acceptance-standard.md)
- [references/04-acceptance-rubric.md](../references/04-acceptance-rubric.md)
- [references/05-progressive-delivery-plan.md](../references/05-progressive-delivery-plan.md)
- [references/06-playwright-acceptance-matrix.md](../references/06-playwright-acceptance-matrix.md)
- [references/07-leetcode-data-source.md](../references/07-leetcode-data-source.md)
- [references/08-animation-motion-design.md](../references/08-animation-motion-design.md)
- [references/09-layout-visual-design.md](../references/09-layout-visual-design.md)

## 维护命令

```bash
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" build   # 更新总目录和分卷目录
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" check   # ID/路径/依赖/孤儿章节/链接/目录同步
```
