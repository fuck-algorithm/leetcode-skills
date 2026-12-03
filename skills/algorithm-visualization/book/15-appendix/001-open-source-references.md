# B15-C001 开源参考与可借鉴点

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：开源参考与可借鉴点的现行约定与检查依据
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) 12. 开源参考与可借鉴点。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 12. 开源参考与可借鉴点

| 项目 | 值得借鉴 |
| --- | --- |
| [algorithm-visualizer](https://github.com/algorithm-visualizer/algorithm-visualizer) | tracer 状态计数、按结构拆分渲染器、命令按延迟分块、指数级速度控制 |
| [Pathfinding-Visualizer](https://github.com/clementmihailescu/Pathfinding-Visualizer) | `current`/`visited` 双状态、速度档位、最短路径逐段绘制、图例 |
| [algo-visualizers](https://github.com/sadanandpai/algo-visualizers) | CSS FLIP 位移动画、async generator 控制执行、比较/交换计数 |
| [AlgorithmVisualizer (TamimEhsan)](https://github.com/TamimEhsan/AlgorithmVisualizer) | 复用 SVG 工作区、分阶段插入/删除动画 |
| [algorithms-visualization](https://github.com/IllegalCreed/algorithms-visualization) | 快照 + 播放器分离、四语言执行行映射、步骤解说、回退/循环/变量面板 |
| [LeetCodeAnimation](https://github.com/MisterBooo/LeetCodeAnimation) | 单步 + 回退 + 倍速 + 语音解说、关键帧预览 |
| [illustrated-algorithms](https://github.com/ovidiuch/illustrated-algorithms) | 同一份源码执行与展示、过渡中途暂停/回退、调用栈可视化 |
| [sound-of-sorting](https://github.com/bingmann/sound-of-sorting) | 即时操作着色、上一状态保留、比较/访问计数 |
| [manim](https://github.com/3b1b/manim) | 程序化缓动与镜头语言（质量参考，非 Web 实现） |

**共性结论**：优秀的算法可视化都不是“把数据画出来再刷新”，而是
**快照 + 语义步骤 + 稳定布局 + 单一焦点 + 教学解说 + 可回退播放**。
本 Skill 的模板与 AC-023 正是按这六点落地。
