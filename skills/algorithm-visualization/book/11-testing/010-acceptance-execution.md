# B11-C010 必过集合与执行阈值

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：浏览器环境、重试与最终通过要求
> 迁移来源：[旧参考导航](../../references/06-playwright-acceptance-matrix.md) §3–§4。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 3. 必过集合（Blocking E2E）

`tests/e2e/acceptance.spec.ts` 中全部 18 条用例均为必过集合，必须 100% 通过；另加 `tests/e2e/canvas-geometry.spec.ts` 的3条几何用例，同样阻断发布：

- E2E-001 ~ E2E-010
- E2E-011（题目含多解法时必须通过；单解法时该用例会自检并跳过多解法分支）
- E2E-012 ~ E2E-018

## 4. 执行阈值

- 执行环境：Chromium，视口 1920x1080。
- 首次执行先运行 `npm run test:e2e:install`。
- 核心链路默认不重试；仅 flaky 场景允许最多 2 次重跑并留痕。
- 最终结论规则：
  - 编号验收或几何 E2E 任一失败 => AC-017 = FAIL => 总结论 FAIL
  - 编号验收及几何 E2E 全通过，且 AC-001~AC-025 都 PASS => 总结论 PASS
