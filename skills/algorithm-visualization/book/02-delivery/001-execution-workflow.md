# B02-C001 固定执行流程与脚手架基线

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：初始化、先验测试、分镜实现与最终交付的执行顺序

## 核心流程（固定顺序）

1. **自动获取题目信息**：从用户输入提取题号/slug，先运行 `fetch-leetcode-problem.py`（本地缓存优先）；仅当脚本失败时才使用 WebFetch/GraphQL 兜底。缺失项一次性向用户确认，不要逐条追问；把抓取结果保存到 JSON 文件，scaffold 时通过 `--description-file` 注入（AC-025）。
2. **明确当前阶段**：确定 M0-M4 阶段（见 `references/05-progressive-delivery-plan.md`）。
3. **项目骨架初始化**：必须使用脚手架脚本生成，不要手工复制模板：
   ```bash
   python3 "${CLAUDE_SKILL_DIR}/scripts/fetch-leetcode-problem.py" {slug} \
     > /tmp/leetcode-{slug}-problem.json

   node "${CLAUDE_SKILL_DIR}/scripts/scaffold-project.mjs" \
     --out ./leetcode-{题号}-{slug}-visualization \
     --number {题号} --title "{中文标题}" --title-en "{英文标题}" --slug {slug} \
     --description-file /tmp/leetcode-{slug}-problem.json \
     --repo "$(git remote get-url origin)"
   ```
   脚本会自动处理 `.gitignore`、`.github/workflows/deploy.yml`、`public/assets/qrcode-community.png`、双语 README 与全部占位符替换；未提供 `--title-en` 时按 slug 生成确定性英文标题。`--description-file` 为**必填**：脚本把 `description` 与 `constraints` 注入 `problemText.ts`，题面为空、过短或缺约束会直接失败，禁止生成没有题目描述的项目（AC-025）。
3.5. **模板基线自检（改动业务代码前必须做）**：
   ```bash
   cd leetcode-{题号}-{slug}-visualization
   npm install
   npm run test:e2e:install   # 首次执行，安装 Chromium
   npm run qa:guard
   npm run test:coverage
   npm run test:e2e
   ```
   基线必须全绿；若模板本身失败，先修模板，不得把失败带入业务实现。
4. **动画与布局方案设计（写代码前必须完成）**：
   - 先阅读 `references/09-layout-visual-design.md` §2–§8，按空间预算确定 header / 输入 / 页签 / 控制栏 / 画布 / 代码栏尺寸；**画布优先**，不允许先排标题和边距再分配剩余空间
   - 阅读 `references/08-animation-motion-design.md` 的 §2、§3、§8
   - 按 08 §2 的因果链和 §8 的算法族配方列出每轮事件：读取、计算、条件 true/false、写回、指针移动、退出；各自形成可回退快照，不能因为步数超过 40 就压缩。优先选更小的合法样例，并给每步分配 `operation`、焦点、实际数值、`narration`、`anchorIds`
   - 按 08 §7.1.1–§7.1.2 逐帧列出元素含义、条件/公式、旧值→新值、箭头源→目标及文字；画布本身必须能解释操作，不能只靠代码或长段解说
   - 按 §5 规划稳定坐标与 ID 规则，按 §3 选定动效时长
   - 将结果写入生成项目的 `docs/ANIMATION_SPEC.md`（模板已提供，必须逐项填写）
5. **TDD 测试先行**：
   - 每新增一个 hook/component/feature，先写对应单元测试
   - 每新增一种解法的数据/动画映射，先补 `solutionRegistry.test.ts` 断言（操作非空、ID 稳定、frame 引用有效）
   - `features/animation/` 的状态/时间/图例纯函数必须有单测
   - 所有测试跑红（预期失败）后再开始实现
   - 运行 `npm run test:unit`，确保全部变绿后才进入下一步
6. **核心交互与动效实现**：完成头部、输入栏、代码面板、可视化画布、控制面板；布局按 09 的空间预算与间距系统落地（单行标题、无大留白、画布占主体），画布按 08 §6 使用分层 keyed join + enter/update/exit 过渡，并渲染操作徽标、解说、固定图例与指标。
7. **多解法隔离实现**（如适用）：每种解法独立步骤、独立代码映射、独立画布上下文。
8. **工程化、仓库元数据与部署**：lint/type-check/build + GitHub Pages Action；提交前核对根目录 **双语 README**（`README.md` 英文默认 + `README.zh-CN.md` 简体中文，顶部互链、结构一致，见第 19、39 条），并运行 `npm run qa:guard` 校验（该脚本会检查双语文件与切换链接，失败即 AC-018 FAIL）；仓库创建并推送后，用 `gh repo edit` 设置英文描述与 Topics，再执行 `npm run qa:repo` 验证。若因未登录失败，请用户先执行 `gh auth login`（凭据只能由用户提供）后重试。
9. **Playwright 自测验收**：按验收矩阵执行并留存证据（含 1x 录屏、相邻步骤截图、reduced motion 截图）。
10. **逐条核对并出报告**：按 AC（含 AC-018、AC-023、AC-024、AC-025）与 Rubric 生成验收结论。

未完成第 9、10 步，不得宣称完成。

## 拆章后的直接阅读入口

旧节号在兼容导航中仍可定位；执行本流程优先直接打开以下现行章节，而不是再整批加载旧文档：

- [B04-C003 因果链切步](../04-storyboard/003-causal-steps.md)、[B04-C004 解说与代码同步](../04-storyboard/004-narration-code.md)。
- [B05-C002 元素清单](../05-visual-language/002-frame-elements.md)、[B05-C003 箭头源→目标](../05-visual-language/003-data-flow.md)。
- [B08-C001 算法族配方](../08-algorithms/001-baseline-recipes.md)。
- [B06-C004 空间预算](../06-layout/004-budget.md)、[B06-C008 实际屏幕可读性](../06-layout/008-canvas-readability.md)。
- [B09-C003 分层 join](../09-rendering/003-keyed-join.md)、[B09-C002 运动节奏](../09-rendering/002-motion-grammar.md)。
- [B11-C008 E2E 矩阵](../11-testing/008-e2e-matrix.md)、[B11-C009 AC 映射](../11-testing/009-ac-matrix.md)。
