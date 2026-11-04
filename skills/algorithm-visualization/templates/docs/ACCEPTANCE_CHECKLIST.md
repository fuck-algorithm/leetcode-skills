# 验收清单（AC-ID，逐条可执行）

> 验收必须在 `1920x1080` 视口执行；AC-001 还需在 `1366x768` 复测，除非条目内另有说明。
> 每条都要填 `PASS/FAIL/N/A`，并附证据。

| AC-ID | 验收项 | 验收操作（必须执行） | 通过标准（量化） | FAIL 判定 |
| --- | --- | --- | --- | --- |
| AC-001 | 单屏布局与空间预算成立 | 分别在 1920×1080、1366×768 打开首页：不滚动，检查五大区域可见，并测量 header/输入/页签/控制栏/画布/SVG 尺寸 | `scrollHeight <= innerHeight + 4`；header ≤52px；非画布区域 ≤26%（1920×1080 ≤22%）；画布卡片 ≥62%（1920×1080 ≥76%）、SVG ≥50%（1920×1080 ≥66%）视口高；画布宽度 ≥68%（1920×1080 ≥70%）；五大区域可见 | 纵向滚动；任一区域不可见；header 过高；画布占比不足；出现 20px 以上无信息留白；控制栏多行 |
| AC-002 | 双语标题与题目链接正确 | 在 English/简体中文模式分别检查标题并点击 | 首访默认 English；切换到简体中文后标题为“题号+中文标题”；两种模式的 LeetCode 链接均正确且 `target="_blank"` | 默认中文/缺语言切换；标题、链接或语言不同步 |
| AC-003 | Hot100 链接正确 | 点击左上 Hot100 | href 为 `https://fuck-algorithm.github.io/leetcode-hot-100/` 且新标签打开 | 链接不一致或未新标签 |
| AC-004 | GitHub 徽标链接正确 | 点击右上 GitHub 徽标 | href 为当前仓库 URL 且新标签打开 | 链接错误或未新标签 |
| AC-005 | Star 获取+缓存+失败回退 | 用固定时钟与 API 拦截测试：成功后重载；再测试 stale cache 失败、无缓存失败、冷却期内重载 | 成功响应缓存 1800s；`0` 是有效缓存；API 失败时显示 stale 值或 `0`；失败后跨刷新 1800s 不再请求，冷却到期才重试；缓存禁用时页面仍可用 | TTL 错误、重复请求、丢弃 stale 值、显示 NaN 或报错崩溃 |
| AC-006 | 多解法独立（如有） | 进入解法A播到中间，切到解法B再切回A | 切换时 step 重置到初始；A/B 步骤与高亮互不串状态 | 切换后沿用另一解法状态 |
| AC-007 | 输入栏完整可用 | 分别测试：非法输入、合法输入、样例、随机 | 非法输入有错误提示且不重算；合法输入触发重算并回到 Step 1；样例与随机都能产出合法数据 | 非法触发重算、合法不重算、样例/随机失效 |
| AC-008 | 代码四语言+记忆 | 切换 Java/Python/Go/JS，刷新页面 | 四语言按钮都可切；默认 Java；刷新后保留上次语言；存在行号与当前行高亮 | 缺语言、刷新丢失语言、无行号/无高亮 |
| AC-009 | 画布交互与信息密度 | 在画布拖拽、滚轮缩放，观察节点与箭头标注 | 拖拽后视图位置变化；缩放比例变化；可见状态迁移箭头/标签；空节点（null）可见 | 拖拽或缩放无效；缺少状态箭头或空节点 |
| AC-010 | 数据结构联动可视化 | 播放至少 3 步，观察栈/队列/哈希联动区 | 至少一个联动结构随步骤发生可见变化（增删改） | 步骤变化但联动区静态不变 |
| AC-011 | 快捷键+进度拖拽 | 依次按 `→` `←` `Space` `R`，再拖拽进度条到 80% | `→` 步进+1，`←` -1，`Space` 切换播停，`R` 回到初始；拖拽后 currentStep 跳转到对应位置 | 任一快捷键无效或拖拽不跳步 |
| AC-012 | 速度记忆 | 将速度切到非默认（如 2x），刷新页面 | 刷新后速度保持为上次值 | 刷新后恢复默认速度 |
| AC-013 | 交流群二维码比例 | hover 悬浮球显示二维码 | 二维码可见；渲染宽高比与图片原始宽高比偏差 < 2% | 不显示二维码或明显拉伸变形 |
| AC-014 | 无紫色主题 | 运行 `npm run qa:guard` 并人工检查首屏 | 脚本通过且首屏无紫色主视觉/强调色 | 脚本报紫色 token 或肉眼可见紫色主色 |
| AC-015 | Pages 部署配置有效 | 检查 `.github/workflows/deploy.yml` | 包含 `npm ci/lint/type-check/build/configure-pages/upload-pages-artifact/deploy-pages` 全步骤 | 缺任一步骤或 workflow 文件不存在 |
| AC-016 | lint/type-check/build 全通过 | 运行 `npm run lint && npm run type-check && npm run build` | 三条命令 exit code 都为 0 | 任一命令失败 |
| AC-017 | 核心 E2E 全通过 | 运行 `npm run test:e2e` | 必过集合 `E2E-001/002/003/006/007/008/009/010` 全部通过（多解法题加 E2E-011） | 必过集合任一失败 |
| AC-018 | README 双语且默认英文 | 打开仓库首页（README.md）与 README.zh-CN.md，检查语言切换链接与内容结构 | README.md 为英文（GitHub 默认展示，无中文字符），README.zh-CN.md 为简体中文；两份互相链接、二级标题数量一致；仅保留题目标题、一句话说明、题目链接、Pages 演示链接 | 缺少任一语言版本、默认不是英文、无切换链接、结构不一致、出现大段教程或开发细节 |
| AC-019 | 单元测试与覆盖率全通过 | 运行 `npm run test:coverage` | exit code = 0，且 lines >= 60%、functions >= 60%、branches >= 50% | 任一单元测试失败或覆盖率低于阈值 |
| AC-020 | 单元测试目录存在 | 检查 `tests/unit/` 目录 | 存在且至少包含 1 个 `.test.ts(x)` 文件 | 目录缺失或无单元测试 |
| AC-021 | Vitest 配置完整 | 检查 `package.json` | 包含 `test:unit` script 和 `vitest` devDependency | 任一缺失 |
| AC-022 | validateInput 有单元测试覆盖 | 检查 `tests/unit/features/solutions/` | 每种解法的 `validateInput` 均有正负向单元测试 | 任一解法缺失测试 |
| AC-023 | 动效语法与教学层完整 | 以 1x 播放并步进 3 步；检查解说/操作徽标/图例/焦点；检查栈/队列容器、箭头文字与标注；快速切换解法 3 次；开启系统 reduced motion 再播放 | 每步有 `operation` 徽标与独立解说；图例固定可见；每帧唯一 `current`；相邻步骤位置稳定无整屏重绘；栈/队列有槽位/计数/指针/空状态；箭头有语义文字；切帧后无残留 DOM；reduced motion 下无过渡但状态/解说完整 | 缺徽标/解说/图例、每步 `selectAll('*').remove()`、焦点丢失、栈/队列裸节点、无文字箭头、标签遮挡、切换后残留元素或 reduced motion 丢信息 |
| AC-024 | GitHub 仓库描述、Topics 与首页 URL 合规 | 运行 `npm run qa:repo`（或 `gh repo view <owner>/<repo> --json description,repositoryTopics,homepageUrl`） | 描述非空、为英文（无中文字符）且不少于 20 字符；Topics 至少 6 个，并包含 `leetcode`、`algorithm`、`visualization`、`typescript`、`react`、`d3`；主页 URL 指向 GitHub Pages | 描述缺失或为中文、Topics 数量不足、缺少必需标签或主页 URL 无效 |
| AC-025 | English/简体中文 UI 完整并保留状态 | 无偏好首次打开；核对全部 UI；切换语言并刷新 | 默认 English；语言切换器可见；E2E-016 和 E2E-017 覆盖文案完整、偏好持久化与演示状态不重置 | 缺翻译、默认非 English、切换语言重置输入/步骤/播放/弹窗/画布状态 |

## 必过规则（Blocking）

- 所有 AC 默认都是 Blocking。任一 AC=FAIL，最终结论必须是 `FAIL`。
- 仅 AC-006 在“题目无多解法”时可填 `N/A`，并在验收报告写原因。
- 每条 AC 必须附证据（截图、日志、命令输出、trace 之一或组合）。