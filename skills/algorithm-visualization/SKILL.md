---
name: algorithm-visualization
description: 为 LeetCode 题目创建交互式算法可视化教学网站（TypeScript + React + D3.js 单屏应用）。当用户要求为某道 LeetCode 题（题号或 slug）制作算法动画、可视化、题解演示网站，或要求把题解做成可播放的分步演示时使用；支持多解法、四语言代码高亮、播放控制与 GitHub Pages 发布。
allowed-tools:
  - Read
  - Write
  - Edit
  - Glob
  - Grep
  - WebFetch
  - AskUserQuestion
  - Bash(git *)
  - Bash(gh repo *)
  - Bash(npm *)
  - Bash(npx *)
  - Bash(node *)
  - Bash(python3 *)
---

# 算法可视化 Skill · 规范书入口

## 目标与底线

为 LeetCode 题目创建 TypeScript + React + D3.js 单屏教学网站。第一目标是让初学者看懂执行过程，不是只把数据画出来。

- **因果链完整**：读取、计算、判断、写回、移动分别展示；失败分支、回溯和终止不能跳过。步数多时优先缩小合法演示样例，不能强制压缩关键过程。
- **画布自解释、画布优先**：默认实际SVG面积至少占视口80%，目标85–90%或更高，不能只测高度；代码/数据按需展开。元素含义、条件/公式、旧值→新值、箭头来源→目标可读；稳定 ID、分层 keyed join，禁止每步整屏重绘；支持 reduced motion 且信息不丢失，禁止紫色。
- **算法题目与算法思路是两个独立弹窗**：右上按“算法题目 → 算法思路 → GitHub”排列。题目描述含完整题干、示例与逐条约束，不能只挂链接。
- **测试先行、证据交付**：未执行测试不能写“通过”；模板示例必须替换为真实题目的算法与分镜。

## 书籍导航：先定位，再按需读取

**第一步读取 [阅读协议](book/00-foundations/001-reading-protocol.md)。**
全书采用“入口 → 总目录 → 分卷目录 → 章节”的树型组织：

- [全书总目录](book/README.md)：各卷范围、任务路线及旧目录入口。
- [全书架构](book/00-foundations/002-architecture.md)：百万字扩容、稳定 ID、单一事实来源。
- [扩写规则](book/00-foundations/003-authoring.md)：新增/拆章、章节状态、依赖和校验。
- [100条动画细节与实现证据](book/15-appendix/003-rule-index.md)：每条有执行、示例和验证；[统一坐标参考](book/06-layout/013-coordinate-system.md)含可复用代码。
- `book/catalog.json`：机器可读目录；ready 有正文，planned 仅规划、不是现行要求。

**禁止一次加载全书，也不要一次读取所有 references。** 每个子任务先按目录或关键词定位，再读取命中章及前置依赖；每轮约 2–5 章。已在上下文且未变更的章不重复读。

```bash
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" route new-project
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" route storyboard
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" find "箭头"
node "${CLAUDE_SKILL_DIR}/scripts/book.mjs" show B05-C003
```

脚本仅列 ID、摘要、路径和依赖，不自动灌入正文。安装后用 `${CLAUDE_SKILL_DIR}` 定位资源；不要写死仓库相对路径。旧 `references/01`～`09` 仅是兼容导航，新内容维护在 book 中。

默认UI为English，支持简体中文及偏好持久化；切换语言不重置输入、步骤、播放、弹窗和镜头。AC-025同时包含双语UI（E2E-016/017）与独立题目弹窗（E2E-018）。

## 核心执行顺序

1. **输入与题面**：用户提供题号或 slug，其余优先自动获取。读 [B03-C001 输入前置](book/03-data/001-input-prerequisites.md)；抓取输出保存 JSON，不能丢弃。
   ```bash
   python3 "${CLAUDE_SKILL_DIR}/scripts/fetch-leetcode-problem.py" {slug_or_number} \
     > /tmp/leetcode-{slug}-problem.json
   ```
2. **基线与阶段**：执行 `route new-project`，读取输出的章节；按 [B02-C001 固定流程](book/02-delivery/001-execution-workflow.md) 生成项目：
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/scaffold-project.mjs" \
     --out ./leetcode-{题号}-{slug}-visualization \
     --number {题号} --title "{中文标题}" --title-en "{英文标题}" --slug {slug} \
     --description-file /tmp/leetcode-{slug}-problem.json \
     --repo "$(git remote get-url origin)"
   ```
   `--description-file` 必填，题面注入 `problemText.ts`（AC-025）。项目内先安装依赖和 Playwright 浏览器，跑 `qa:guard`、`test:coverage`、`test:e2e` 基线，再改业务实现。
3. **设计分镜**：执行 `route storyboard`，先按 [解法变体选型](book/08-algorithms/033-solution-selection.md)为每个真实解法明确前提、输出、区间/相等/复用/更新时机，再按命中配方设计。填写 `docs/ANIMATION_SPEC.md` 的逐步状态、焦点、实际值、anchor、元素字典和箭头；用 [拆步判定表](book/04-storyboard/011-step-design.md)核对读写差分、短路与提交时机，不把一整轮循环塞成一帧。
4. **布局与实现**：执行 `route canvas` 和 `route rendering`，按当前子任务分批读章；先按 [元素生命周期](book/05-visual-language/009-element-design.md)定义身份、区域、空态、结果与退出条件，再补红灯单测并实现。多解法必须独立步骤、代码映射和画布上下文。
5. **测试与评审**：执行 `route testing`。运行 lint、type-check、build、coverage、E2E；按 [逐帧审查协议](book/11-testing/017-canvas-review.md)检查代表帧语义、真实遮挡、非顺序目标一致性和resize状态，留存录屏、截图、reduced motion 证据。
6. **发布与交付**：执行 `route publishing`。双语 README 默认英文（`README.md` + `README.zh-CN.md`），通过 `gh repo edit` 配置英文描述与 Topics，再运行 `npm run qa:repo`；GitHub Pages 经 Actions 发布。不得用目录检查代替产品验收。

只修改某一功能时选择相应路线；修改规范书本身执行 `route authoring`。专项细化可用 `route step-design`、`route element-design`、`route linked-list-reversal`，避免为单个主题加载整条大路线。哈希表按 [B07-C007](book/07-structures/007-hash-map.md)区分查询、插入与覆盖。完整示例见 [B13-C001](book/13-examples/001-two-sum-delivery.md)，链表断链/重连见 [B13-C004](book/13-examples/004-linked-list-reversal.md)；示例不是模板已实现的真实题目功能。

画布结构按题型专项读取：`route tree-canvas`、`route graph-canvas`、`route grid-canvas`、`route recursion-canvas`；只做画面检查用 `route canvas-review`，处理快速跳步/切换与退场残留用 `route playback-interruption`。分别核对左右/空孩子、边方向与权值、行列与越界、DP状态版本、调用帧所有权和过期回调；不能以通用节点能画出来就视为已支持这些结构与时序。

算法细化先用 `route solution-design` 定位，不全量加载算法卷。按需选 `array-recipes`、`sorting-recipes`、`traversal-recipes`、`shortest-path-recipes`、`knapsack-recipes`、`interval-recipes`；只需一个变体时直接 `show` 对应章。不同解法用独立步骤/anchor/场景，比较语义里程碑而非相同步号；无对应ready配方时按真实代码推演，不用planned标题冒充规范。

## 现行强约束：执行对应领域前必须读

原 1–41 条强约束已拆到以下负责章节，编号保留；本入口摘要不替代正文：

| 领域 | 负责章节 |
| --- | --- |
| 产品交互（1–13） | [B01-C001](book/01-product/001-blocking-product.md) |
| 工程交付（14–23） | [B10-C001](book/10-engineering/001-blocking-engineering.md) |
| 动画教学（24–35，AC-023） | [B04-C001](book/04-storyboard/001-blocking-teaching.md) |
| 空间布局（36–38） | [B06-C001](book/06-layout/001-blocking-layout.md) |
| 仓库展示（39–40，AC-024） | [B12-C001](book/12-publishing/001-blocking-repository.md) |
| 题目弹窗（41，AC-025） | [B01-C002](book/01-product/002-blocking-problem-modal.md) |

## 验收与失败闭环

最终结论只有 PASS / FAIL；以 [B11-C001 最终口径](book/11-testing/001-final-acceptance.md) 为准：B1–B7 全满足、AC-001 ~ AC-025 全部通过、18 条编号验收及 3 条几何 E2E 必过、无 P0/P1、Rubric ≥80 且证据完整，才可 PASS。

失败按 [B11-C002](book/11-testing/002-failure-loop.md) 记录证据、定级、修复、回归并复判；不能吞失败或把未执行标通过。交付说明改动、实测命令与结果、验收结论、未完成项及阻塞。

## 调用

```text
/leetcode-skills:algorithm-visualization 帮我为 LeetCode 第 1 题创建可视化
```
