# B06-C005 间距系统

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：间距系统的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/09-layout-visual-design.md) 3. 间距系统。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 3. 间距系统

### 3.1 只允许 4 的倍数

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
```

- 页面级 padding：8px（工作区）/ 12px（横向栏）。
- 相邻功能栏：`gap: 0` 或 8px；栏与栏之间用 1px 分隔线，不用空白。
- 卡片内部 padding：5–10px；教学层更紧凑。
- **禁止**：外层 `padding: 20px/24px/32px`，`gap: 24px/32px`，`margin-top: 24px` 等“大呼吸感”写法。
- **禁止**：标题栏下面再加一条副标题/说明栏；需要说明就放进画布解说或弹窗。

### 3.2 模板实测结构

```text
header        44px  padding 0 12px   # 右上含“算法题目/算法思路/GitHub（从左到右，前两项分别打开独立弹窗）”三个操作
input bar     42px  padding 6px 12px
tabs          30px  padding 4px 12px
workspace     flex  padding 8px, gap 8px
footer        48px  padding 5px 12px
canvas card   title 24px / caption ≤34px / meta 20px / echo 15px
```

除画布卡片内部的 info 区外，任何区域的纵向内边距不得超过 12px。
