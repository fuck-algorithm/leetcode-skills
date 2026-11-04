# 验收报告

## 基本信息

- 题目：LeetCode {题号}. {中文标题}
- 仓库：{github_repo}
- 提交：{commit_sha}
- 日期：{date}

## 阶段判定（M0-M4）

- 当前阶段：{stage}
- 进入下一阶段条件是否满足：{yes_or_no}
- 说明：阶段通过不等于最终通过，仍需满足 B1-B7

## 最终判定模型（B1-B7）

| Gate | 说明 | 结果（PASS/FAIL） | 证据 |
| --- | --- | --- | --- |
| B1 | 一票否决项为 0 |  |  |
| B2 | lint/type-check/build/test:coverage/test:e2e 全通过 |  |  |
| B3 | Playwright 必过集合（17 条）100% 通过 |  |  |
| B4 | AC-001~AC-025 全部通过（仅 AC-006 可按条件 N/A） |  |  |
| B5 | P0/P1 缺陷为 0 |  |  |
| B6 | Rubric 综合分 >= 80 |  |  |
| B7 | 证据完整（命令/截图/闭环记录） |  |  |

## AC 逐条验收结果（必须逐项填写；编号与 checklist 同步）

| AC-ID | 结果 | 证据 | 备注 |
| --- | --- | --- | --- |
| AC-001 |  |  |  |
| AC-002 |  |  |  |
| AC-003 |  |  |  |
| AC-004 |  |  |  |
| AC-005 |  |  |  |
| AC-006 |  |  |  |
| AC-007 |  |  |  |
| AC-008 |  |  |  |
| AC-009 |  |  |  |
| AC-010 |  |  |  |
| AC-011 |  |  |  |
| AC-012 |  |  |  |
| AC-013 |  |  |  |
| AC-014 |  |  |  |
| AC-015 |  |  |  |
| AC-016 |  |  |  |
| AC-017 |  |  |  |
| AC-018 |  |  |  |
| AC-019 |  |  |  |
| AC-020 |  |  |  |
| AC-021 |  |  |  |
| AC-022 |  |  |  |
| AC-023 |  |  |  |
| AC-024 |  |  |  |
| AC-025 |  |  |  |

## 双语覆盖证据

- 首访默认 English 截图：{evidence_path}
- 简体中文完整 UI 截图：{evidence_path}
- 中英文切换状态不重置录屏/截图：{evidence_path}
- README.md / README.zh-CN.md：{evidence_path}

## 验收轮次记录（Round N）

| Round | 失败项 | 缺陷等级 | 根因 | 修复动作 | 复测结果 | 结论 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |  |

## GitHub 仓库元数据核验

- English description: {description}
- Topics: {topics}
- Pages homepage URL: {homepage_url}
- 核验命令与结果：`gh repo view {owner}/{repo} --json description,repositoryTopics,homepageUrl`

## 质量评分（Rubric）

| 项目 | 分数（0-5） | 备注 |
| --- | --- | --- |
| 首屏信息架构 |  |  |
| 分镜清晰度 |  |  |
| 动效与运动语法 |  |  |
| 代码同步准确性 |  |  |
| 画布信息密度 |  |  |
| 交互可控性 |  |  |
| 多解法可比性 |  |  |
| 稳定性 |  |  |
| 工程发布质量 |  |  |
| 国际化完整度 |  |  |
| 文档完整性 |  |  |

- Rubric 综合分：{score}

## 命令结果

```bash
npm run qa:guard
npm run lint
npm run type-check
npm run build
npm run test:coverage
npm run test:e2e
```

## 缺陷记录

| ID | 等级 | 描述 | 状态 |
| --- | --- | --- | --- |
|  |  |  |  |

## 豁免项（如有）

- {none_or_items}

## 最终结论

- `PASS`：B1-B7 全部通过
- `FAIL`：任一 Gate 失败

本次结论：{PASS_or_FAIL}