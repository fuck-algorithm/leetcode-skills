# B13-C001 两数之和：端到端执行示例

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：从抓题到项目生成、真实解法实现和验收的示范

## 端到端执行示例：LeetCode 第 1 题"两数之和"

以下示例展示从用户输入到最终验收的完整流程，执行时参照此步骤但替换为实际题目数据。

### 阶段 1: 获取题目信息

1. 从用户输入提取题号 `1`，运行脚本并把结果存成文件（后续注入题面用）：
   ```bash
   python3 "${CLAUDE_SKILL_DIR}/scripts/fetch-leetcode-problem.py" 1 \
     > /tmp/leetcode-two-sum-problem.json
   ```
2. 解析输出获得：中文标题"两数之和"、题目描述、约束 `2 <= nums.length <= 10^4`
3. 确认数据结构类型：**数组**

### 阶段 2: 项目骨架初始化

1. 用脚手架生成项目（自动替换占位符、复制 dotfiles 与二维码）：
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/scaffold-project.mjs" \
     --out ./leetcode-1-two-sum-visualization \
     --number 1 --title "两数之和" --title-en "Two Sum" --slug two-sum \
     --description-file /tmp/leetcode-two-sum-problem.json \
     --repo "$(git remote get-url origin)"
   ```
2. 运行 `npm install`
3. 运行 `npm run qa:guard && npm run test:coverage && npm run test:e2e`，确认模板基线全绿
4. 确认 `npm run type-check` 通过（类型无报错）

### 阶段 3: 编写解法定义

1. 编辑 `features/solutions/solutionRegistry.ts`：
   - 替换 `parseArrayInput` 为针对两数之和的校验逻辑（验证 `[nums, target]` 格式）
   - 替换 `buildCodes()` 中的示例代码为真实的两数之和代码（暴力解法 + 哈希表解法）
   - 替换 `buildSteps()` 中的示例动画步骤为真实的算法执行步骤
   - 在 `createSolutionRegistry()` 中注册至少 2 个解法
2. 根据新解法更新 `App.tsx` 中的 `PROBLEM_CONFIG` 常量（已在阶段 2 由脚手架替换）；**`problemText.ts` 的题面与约束由脚手架注入，属于验收证据，禁止删改、截断或改写成“见题目链接”**（AC-025）
3. **同步更新测试**：
   - `tests/unit/features/solutions/solutionRegistry.test.ts` 必须覆盖真实解法的 `validateInput` 正/负向断言（AC-022）
   - 通用 E2E 用例不得写死旧模板的样例值；题目专属断言请新增用例
   - 检查 `tests/e2e/acceptance.spec.ts` 中的样例 ID（`sample-s1`/`sample-s2`）与真实解法一致

### 阶段 3.5: 动画方案与画布实现

按 `references/08-animation-motion-design.md` 执行：

1. 填写 `docs/ANIMATION_SPEC.md`：结构、步骤表、状态图例、坐标规则、解说与指标。
2. 为每步补齐动画字段：
   - `operation`：本步唯一语义动作（`init/read/calculate/compare/update/swap/move/insert/remove/visit/match/push/pop/enqueue/dequeue/recurse/return/done`）
   - `narration`：动作 + 对象 + 原因/结果，1–2 句，且相邻步骤不得重复
   - `frame.nodes[].status` / `badge` / `sublabel`：焦点、轨迹、索引与“这个值是什么”的一句话说明
   - `frame.arrows[].text`：动作 + 对象；必要时用 `curve` 让开重叠元素
   - `frame.labels[].text/detail`：标注“这是什么/下一步做什么”，两行优先
3. 保持节点 ID 与坐标规则稳定；相邻步骤至少 60% 元素位置不变。
4. 栈/队列用 `createStack/createQueue` 生成容器与节点，所有中间态（空容器、容量上限、出栈/出队后的指针）都要能在画面中读出来。
5. 画布使用模板已有分层（`.layer-containers/.layer-edges/.layer-arrows/.layer-nodes/.layer-labels`）做 keyed join 与 enter/update/exit 过渡，**禁止** `selectAll('*').remove()`。
6. 保留模板的 `operation-badge`、`step-narration`、`canvas-legend`、`canvas-metrics` 与 `prefers-reduced-motion` 适配。
7. 打开页面以 1x 播放一遍、3x 播放一遍、随机跳步 10 次、快速切换解法 3 次，确认无闪烁、无跳帧、无残留元素、解说与画面一致。

### 阶段 4: TDD 测试

1. 编写 `tests/unit/features/solutions/solutionRegistry.test.ts`：
   - 断言 `validateInput` 对合法输入返回 `{ valid: true }`
   - 断言 `validateInput` 对非法输入返回 `{ valid: false, error: ... }`
   - 断言 `generateRandom` 生成的数据能通过 `validateInput`
   - 断言每步 `operation` 非空、节点 ID 稳定且 frame 引用有效
2. 保留并扩展 `tests/unit/features/animation/motion.test.ts`，覆盖状态归一化、图例、指标、倍速/降级时长。
3. 运行 `npm run test:coverage`，确保全部通过且覆盖率达标

### 阶段 5: 工程化与验收

1. 运行 `npm run qa:full`，全部通过（含覆盖率与 E2E）；其中 `qa:guard` 会校验双语 README（`README.md` 英文默认 + `README.zh-CN.md` 简体中文，互链与结构一致）
2. 运行 `npm run test:e2e`，16 条 Playwright 用例 100% 通过（含 E2E-016 题目描述弹层）
3. 核对根目录 `README.md` 与 `README.zh-CN.md` 均存在且为双语（英文默认、无中文泄漏，见第 19、39 条）；确认页面“算法题目”入口的题目描述弹层正文非空且为完整题干（见第 41 条）
4. 配置仓库展示（若仓库尚未创建，先创建并推送）：
   ```bash
   gh repo edit {owner}/{repo} \
     --description "Interactive step-by-step algorithm visualization for LeetCode 1. Two Sum — React + TypeScript + D3.js." \
     --add-topic leetcode --add-topic algorithm --add-topic visualization \
     --add-topic typescript --add-topic react --add-topic d3
   npm run qa:repo
   ```
5. 按 B1-B7 验收口径逐项核对
6. 生成验收报告写入 `docs/ACCEPTANCE_REPORT_TEMPLATE.md`
