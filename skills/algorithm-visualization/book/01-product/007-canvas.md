# B01-C007 画布系统

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：画布系统的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/02-website-requirements-catalog.md) E. 画布系统。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## E. 画布系统

1. 支持拖拽平移与缩放
2. 默认居中，避免元素堆叠
3. 节点/边/数组/哈希/栈队列可视化
4. 状态迁移必须有箭头和文字说明
5. 空节点必须显式绘制（null）
6. 数据流（赋值、比较、指针移动）必须可视化
7. 每步必须有 `operation` 操作徽标与一句 `narration` 解说
8. 状态使用固定语义色板（current/compare/visited/done/path/error），图例始终可见且跨步骤稳定
9. 同一元素跨步骤复用稳定 ID 与坐标；使用 data join + 过渡，禁止整屏重建
10. 每帧唯一焦点，旧焦点转 visited 留痕；最终结果转 done/path
11. 动画时长使用统一 motion token，且短于播放停留时间；跳步先中断过渡
12. 支持 `prefers-reduced-motion`：关闭过渡但保留全部状态与信息
