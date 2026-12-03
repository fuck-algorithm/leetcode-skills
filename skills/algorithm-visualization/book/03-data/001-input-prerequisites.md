# B03-C001 输入前置与自动获取

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：识别题号、获取题面并一次性处理缺失信息

## 输入前置（自动获取优先，用户补充 fallback）

**核心原则**：用户只需提供题号或 slug，其余信息优先自动获取。

### 自动获取执行步骤

当用户提供了题号或 slug 后，必须按以下顺序执行：

1. **运行抓取脚本（本地缓存优先）**：执行 `python3 "${CLAUDE_SKILL_DIR}/scripts/fetch-leetcode-problem.py" {slug_or_number}`。脚本用随插件分发的 `assets/leetcode-problems/index.json` 把题号解析为 slug，再查用户缓存 `~/.cache/leetcode-skills/problems/{slug}.json`；命中则直接返回，未命中才联网抓取并回写缓存。`${CLAUDE_SKILL_DIR}` 由 Claude Code 在插件环境下替换为当前 skill 目录，**不要**写死仓库相对路径 `skills/algorithm-visualization/...`。
2. **解析 JSON 输出**：提取 `number`, `title_cn`, `title_en`, `description`, `constraints`（`title_en` 用于英文 README 与仓库描述）；**把输出保存为文件**（如 `/tmp/leetcode-{slug}-problem.json`），后续 `scaffold-project.mjs` 必须通过 `--description-file` 读取同一份数据注入题面（AC-025）
3. **缺失项确认**：若脚本失败或返回空字段，一次性向用户确认缺少的信息，不要逐条追问

说明：全量题库（约 4300 道）不随仓库克隆，首次使用可先执行 `python3 "${CLAUDE_SKILL_DIR}/scripts/fetch-leetcode-problem.py" --prefetch`，从 GitHub Release 下载约 1.7MB 缓存到 `~/.cache/leetcode-skills/problems`，之后完全离线可用。未预取时脚本按题联网抓取；单题抓取失败会自动回退到全量缓存下载。下载先走 GitHub Release，失败会自动切换 jsDelivr 镜像；也可用 `LEETCODE_SKILL_CACHE_DIR` 改缓存目录、`LEETCODE_SKILL_CACHE_URL` 指定下载源、`LEETCODE_SKILL_CACHE_TIMEOUT` 放宽超时（默认 300s）。

### 必需（无法自动推断）
1. **题号** 或 **slug**（如：1 或 "two-sum"）— 用户必须提供，或通过对话上下文推断
2. **当前仓库 URL**（通过 `git remote` 获取）
3. **至少一种可运行算法代码**（Java/Python/Go/JavaScript）
4. **演示数据结构类型**（树/图/数组/链表/哈希/栈/队列等）

### 可选（已由脚本自动获取，失败时确认）
5. 中文标题 ← 从 HTML 页面抓取
6. 题目描述 ← 从 GraphQL API 获取
7. 输入约束 ← 从描述中提取
8. 若有多解法：每种解法的代码、复杂度、核心思路
