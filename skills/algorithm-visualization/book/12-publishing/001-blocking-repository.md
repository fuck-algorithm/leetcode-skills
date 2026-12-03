# B12-C001 仓库展示与元数据（Blocking）：现行强约束

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：原强约束编号保持不变；执行本领域时必须核对

### 仓库展示与元数据（Blocking）

39. **双语 README，默认英文**：根目录必须同时存在 `README.md`（全英文，GitHub 默认展示）与 `README.zh-CN.md`（简体中文）；两份文件顶部互相提供语言切换链接，二级标题数量一致且结构同步。除语言切换链接外，`README.md` 不得出现中文字符；`README.zh-CN.md` 不得缺少中文内容。`npm run qa:guard` 会校验文件存在、切换链接、英文默认、结构一致性与题目/演示链接。
40. **英文仓库描述与 Topics**：GitHub 仓库描述必须为英文（无中文字符、至少 20 字符，说明题目与演示定位）；Topics 至少 6 个，且必须包含 `leetcode`、`algorithm`、`visualization`、`typescript`、`react`、`d3`。使用 `gh repo edit <owner>/<repo> --description "..." --add-topic ...` 落地，并用 `npm run qa:repo` 验证（需已登录 gh CLI 或 `GH_TOKEN`）；`deploy.yml` 也会在发布前执行该校验，缺失即 AC-024 FAIL。
