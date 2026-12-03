# B01-C010 工程与发布需求

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：工程与发布需求的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/02-website-requirements-catalog.md) H. 工程与发布。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## H. 工程与发布

1. 端口使用 30000-65535（避免默认冲突）
2. CI 必须执行 lint/type-check/build/test:coverage/test:e2e
3. GitHub Actions 发布 Pages，工作流位于 `.github/workflows/deploy.yml`
4. 构建时通过 `VITE_APP_BASE` 自动适配仓库名
5. README 双语且默认英文：`README.md` 为英文（GitHub 默认展示），`README.zh-CN.md` 为简体中文；两份结构一致、顶部互相链接，且只保留题目标题、一句话说明、题目链接、Pages 演示链接
6. GitHub 仓库描述必须为英文，说明题目与演示定位
7. GitHub 仓库必须配置 Topics，至少 6 个，且包含 `leetcode`、`algorithm`、`visualization`、`typescript`、`react`、`d3`
