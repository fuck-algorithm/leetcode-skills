# B11-C005 最低交付与质量回归

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：最低交付与质量回归的执行基线
> 迁移来源：[旧参考导航](../../references/01-quality-targets.md) 4. 最低交付定义（Definition of Done） / 5. 质量回归策略。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 4. 最低交付定义（Definition of Done）

满足以下条件才可标记 Done：

1. 功能实现：符合 SKILL.md 中硬约束
2. 测试通过：`test:coverage` 达标且 Playwright 18 条编号验收与3条几何用例全部通过
3. 工程通过：lint/type-check/build 全绿
4. 文档与仓库展示齐全：双语 README（英文默认 + 简体中文）+ TEST_PLAN + 验收报告；页面有完整题目描述（`problemText.ts` 已注入，弹层可读）；GitHub 仓库有英文描述与必需 Topics（`npm run qa:repo` 通过）
5. 证据完整：输出命令、截图、结果记录
6. 模板基线：生成项目后先跑通 `qa:guard`/`test:coverage`/`test:e2e`，再改业务代码

## 5. 质量回归策略

- 每新增一个可视化能力，都要补至少 1 条 e2e 用例
- 每次重构都要回归运行核心验收矩阵
- 发现错位问题（代码行与画步不同步）优先修复，不可延期
