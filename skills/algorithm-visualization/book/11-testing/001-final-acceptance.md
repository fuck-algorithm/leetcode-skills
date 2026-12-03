# B11-C001 最终验收口径 B1–B7

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：PASS/FAIL 的统一判定模型

## 验收口径（统一，不可改）

最终状态只允许：`PASS` 或 `FAIL`。

按 B1-B7 依次判定：

- **B1**：一票否决项为 0
- **B2**：`lint`、`type-check`、`build`、`test:coverage`、`test:e2e` 全部 exit code = 0
- **B3**：Playwright 必过集合（18 条编号验收 + 3 条几何 E2E）通过率 100%（见 `references/06-playwright-acceptance-matrix.md`）
- **B4**：AC-001 ~ AC-025 全通过（N/A 需写豁免依据与审批人）；AC-023 的动效证据见 `docs/ANIMATION_SPEC.md`，AC-024 的证据为 `npm run qa:repo` 输出，AC-025 的证据为 `problemText.ts` 与 E2E-018 结果
- **B5**：P0/P1 缺陷为 0
- **B6**：Rubric 综合分 >= 80（见 `references/04-acceptance-rubric.md`）
- **B7**：证据完整（命令输出、关键截图、缺陷闭环记录）

判定规则：
- B1-B7 全满足才可 `PASS`
- 任一不满足即 `FAIL`
- `FAIL` 状态下禁止宣称完成
