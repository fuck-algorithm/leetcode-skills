# B10-C001 工程与交付：现行强约束

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：原强约束编号保持不变；执行本领域时必须核对

### 工程与交付

14. 代码必须可维护：TS/TSX 建议不超过 250 行，超过 350 行必须拆分。
15. 开发端口使用 30000-65535 高位端口，避免 3000/5173 默认端口。
16. GitHub Pages 必须通过 Actions 流程部署，工作流必须真实位于 `.github/workflows/deploy.yml`，且至少包含：
   - 依赖安装（`npm ci`，无 lockfile 时回退 `npm install`）
   - `npm run lint`
   - `npm run type-check`
   - `npm run build`
   - `npm run qa:guard`
   - `npm run qa:repo`（校验仓库英文描述与 Topics，使用 `GH_TOKEN`）
   - `configure-pages`
   - `upload-pages-artifact`
   - `deploy-pages`
17. 提交前必须通过 lint、type-check、build、`test:coverage`、`test:e2e`，禁止吞失败。
18. 产出项目必须包含 `docs/` 七个文件，且根目录不得残留 `{题号}`、`{中文标题}`、`{英文标题}`、`{slug}`、`{github_repo}`、`{github_username}` 等模板占位符：
   - `QUALITY_GATE.md`
   - `TEST_PLAN.md`
   - `ACCEPTANCE_CHECKLIST.md`
   - `ACCEPTANCE_REPORT_TEMPLATE.md`
   - `PROGRESSIVE_DELIVERY.md`
   - `PLAYWRIGHT_CASES.md`
   - `ANIMATION_SPEC.md`
19. README 必须**中英双语且默认英文**：根目录必须同时存在 `README.md`（全英文，GitHub 默认展示）与 `README.zh-CN.md`（简体中文），两份顶部互相提供语言切换链接、二级标题数量一致且结构同步；两份各精简为四项：题目标题、一句话说明、题目链接、线上演示链接，不得出现教程、开发细节或无关章节。禁止只提交单一中文 README。
20. 每个新增 `features/` 模块必须配套至少 1 个 `tests/unit/features/**/*.test.ts(x)` 文件。
21. 覆盖率必须由 `npm run test:coverage` 实测：lines >= 60%，functions >= 60%，branches >= 50%（统计范围 `features/` 与 `services/`）；未达标需写豁免说明并由审批人签字。
22. `npm run test:unit`（或 `test:coverage`）必须在本地通过后才能提交；禁止跳过单元测试直接执行 E2E。
23. 每个解法必须保证 `validateInput` 和 `generateRandom` 输出能通过单元测试断言；`npm run qa:guard` 会检查单元测试中是否覆盖 `validateInput`。
