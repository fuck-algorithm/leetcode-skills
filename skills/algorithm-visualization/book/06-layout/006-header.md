# B06-C006 顶部标题与操作区

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：顶部标题与操作区的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/09-layout-visual-design.md) 4. 顶部标题。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 4. 顶部标题

- 高度 44–52px，**单行**；`white-space: nowrap; overflow: hidden; text-overflow: ellipsis`。
- 字号 16px、字重 700；不要再叠加 20px+ 的大标题、英文副标题、作者信息、版本号。
- 标题居中，左侧 Hot 100 返回、右侧思路按钮 + GitHub 徽标用绝对定位放在同一行；不要另起一行放工具按钮。
- 标题可用宽度 = 容器宽度 − 左右操作区，`max-width: calc(100% - 300px)`；长标题省略而不是换行。
- 禁止 banner/hero 式头部（大留白 + 大字 + 副标题），页面顶部不是宣传页。

反例：

```css
.problem-header { min-height: 96px; padding: 24px 32px; }
.problem-title  { font-size: 28px; line-height: 1.6; }
```

正例：

```css
.problem-header { min-height: 44px; padding: 0 12px; }
.problem-title  { font-size: 16px; line-height: 1.2; white-space: nowrap; }
```
