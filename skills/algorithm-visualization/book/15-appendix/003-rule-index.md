# B15-C003 规则与验收追踪

[返回分卷目录](README.md) · [全书目录](../README.md)

## 100项动画细节索引

规则正文只在负责章维护。本表供定位与执行记录使用，不复制正文，也不把规划条目算成已完成规则。

| 规则ID | 设计检查点 | 正文归属 |
| --- | --- | --- |
| B04-C006-R01 | 初始化说清基线 | [B04-C006 不变量的可视化证明](../04-storyboard/006-invariants.md) |
| B04-C006-R02 | 区分已读与已处理 | [B04-C006 不变量的可视化证明](../04-storyboard/006-invariants.md) |
| B04-C006-R03 | 比较前展示不变量范围 | [B04-C006 不变量的可视化证明](../04-storyboard/006-invariants.md) |
| B04-C006-R04 | 提交答案和计算候选分开 | [B04-C006 不变量的可视化证明](../04-storyboard/006-invariants.md) |
| B04-C006-R05 | 结束给出正确性连接 | [B04-C006 不变量的可视化证明](../04-storyboard/006-invariants.md) |
| B04-C007-R01 | 未命中有独立判断帧 | [B04-C007 失败分支与终止](../04-storyboard/007-branches.md) |
| B04-C007-R02 | 连续弹出逐个展示 | [B04-C007 失败分支与终止](../04-storyboard/007-branches.md) |
| B04-C007-R03 | 跳过不等于删除 | [B04-C007 失败分支与终止](../04-storyboard/007-branches.md) |
| B04-C007-R04 | 终止检查不可省略 | [B04-C007 失败分支与终止](../04-storyboard/007-branches.md) |
| B04-C007-R05 | 失败路径设计成样例 | [B04-C007 失败分支与终止](../04-storyboard/007-branches.md) |
| B04-C008-R01 | 一次只改变一个算法事实 | [B04-C008 认知负荷与讲解节奏](../04-storyboard/008-low-load.md) |
| B04-C008-R02 | 新概念先解释后使用 | [B04-C008 认知负荷与讲解节奏](../04-storyboard/008-low-load.md) |
| B04-C008-R03 | 单步解说只回答当前问题 | [B04-C008 认知负荷与讲解节奏](../04-storyboard/008-low-load.md) |
| B04-C008-R04 | 先给观察时间再推进 | [B04-C008 认知负荷与讲解节奏](../04-storyboard/008-low-load.md) |
| B04-C008-R05 | 细分不等于空帧灌水 | [B04-C008 认知负荷与讲解节奏](../04-storyboard/008-low-load.md) |
| B04-C009-R01 | 默认基础步进保持完整 | [B04-C009 长演示的分章组织](../04-storyboard/009-long-playback.md) |
| B04-C009-R02 | 按轮次分章不删帧 | [B04-C009 长演示的分章组织](../04-storyboard/009-long-playback.md) |
| B04-C009-R03 | 首次完整迭代精讲 | [B04-C009 长演示的分章组织](../04-storyboard/009-long-playback.md) |
| B04-C009-R04 | 大输入显式预算 | [B04-C009 长演示的分章组织](../04-storyboard/009-long-playback.md) |
| B04-C009-R05 | 重置语义可预测 | [B04-C009 长演示的分章组织](../04-storyboard/009-long-playback.md) |
| B05-C004-R01 | 值身份和位置分离 | [B05-C004 指针与索引语法](../05-visual-language/004-pointers.md) |
| B05-C004-R02 | 多个指针共点不重叠 | [B05-C004 指针与索引语法](../05-visual-language/004-pointers.md) |
| B05-C004-R03 | 索引越界有专门位置 | [B05-C004 指针与索引语法](../05-visual-language/004-pointers.md) |
| B05-C004-R04 | 指针名与箭头方向一致 | [B05-C004 指针与索引语法](../05-visual-language/004-pointers.md) |
| B05-C004-R05 | 移动只变位置不换身份 | [B05-C004 指针与索引语法](../05-visual-language/004-pointers.md) |
| B05-C005-R01 | 公式先给符号含义 | [B05-C005 公式与条件卡片](../05-visual-language/005-formula-cards.md) |
| B05-C005-R02 | 符号式与代入式对应 | [B05-C005 公式与条件卡片](../05-visual-language/005-formula-cards.md) |
| B05-C005-R03 | 真假直接写出来 | [B05-C005 公式与条件卡片](../05-visual-language/005-formula-cards.md) |
| B05-C005-R04 | 旧值和新值同时可见 | [B05-C005 公式与条件卡片](../05-visual-language/005-formula-cards.md) |
| B05-C005-R05 | 单位与结果类型明确 | [B05-C005 公式与条件卡片](../05-visual-language/005-formula-cards.md) |
| B05-C007-R01 | 结构关系与操作流分层 | [B05-C007 多路数据流](../05-visual-language/007-multi-flow.md) |
| B05-C007-R02 | 读和写的路径分开 | [B05-C007 多路数据流](../05-visual-language/007-multi-flow.md) |
| B05-C007-R03 | 返回不是探索 | [B05-C007 多路数据流](../05-visual-language/007-multi-flow.md) |
| B05-C007-R04 | 依赖多时分批强调 | [B05-C007 多路数据流](../05-visual-language/007-multi-flow.md) |
| B05-C007-R05 | 路由避让不是调透明度 | [B05-C007 多路数据流](../05-visual-language/007-multi-flow.md) |
| B06-C013-R01 | 五个坐标空间有边界 | [B06-C013 统一坐标与结构布局](../06-layout/013-coordinate-system.md) |
| B06-C013-R02 | 原点只加一次 | [B06-C013 统一坐标与结构布局](../06-layout/013-coordinate-system.md) |
| B06-C013-R03 | 中心和外框角点显式命名 | [B06-C013 统一坐标与结构布局](../06-layout/013-coordinate-system.md) |
| B06-C013-R04 | 禁止混入设备像素比 | [B06-C013 统一坐标与结构布局](../06-layout/013-coordinate-system.md) |
| B06-C013-R05 | 复制统一工具而非重写公式 | [B06-C013 统一坐标与结构布局](../06-layout/013-coordinate-system.md) |
| B06-C014-R01 | 边从对象外沿发出 | [B06-C014 碰撞检测与路由](../06-layout/014-collision.md) |
| B06-C014-R02 | 标注尺寸与实际字体一致 | [B06-C014 碰撞检测与路由](../06-layout/014-collision.md) |
| B06-C014-R03 | 候选位置失败需要反馈 | [B06-C014 碰撞检测与路由](../06-layout/014-collision.md) |
| B06-C014-R04 | 曲线按完整包围盒计算 | [B06-C014 碰撞检测与路由](../06-layout/014-collision.md) |
| B06-C014-R05 | 关键内容宁换行不截断 | [B06-C014 碰撞检测与路由](../06-layout/014-collision.md) |
| B06-C015-R01 | fit 根据完整边界 | [B06-C015 镜头与用户缩放](../06-layout/015-camera.md) |
| B06-C015-R02 | 自动 fit 不逐帧执行 | [B06-C015 镜头与用户缩放](../06-layout/015-camera.md) |
| B06-C015-R03 | 自动镜头与用户镜头分组 | [B06-C015 镜头与用户缩放](../06-layout/015-camera.md) |
| B06-C015-R04 | resize 不累积误差 | [B06-C015 镜头与用户缩放](../06-layout/015-camera.md) |
| B06-C015-R05 | 给用户明确重置镜头 | [B06-C015 镜头与用户缩放](../06-layout/015-camera.md) |
| B07-C002-R01 | 固定槽距与原点 | [B07-C002 数组与槽位](../07-structures/002-array.md) |
| B07-C002-R02 | 交换以元素身份为键 | [B07-C002 数组与槽位](../07-structures/002-array.md) |
| B07-C002-R03 | 空数组也有结构 | [B07-C002 数组与槽位](../07-structures/002-array.md) |
| B07-C002-R04 | 窗口边界与格边一致 | [B07-C002 数组与槽位](../07-structures/002-array.md) |
| B07-C002-R05 | 原始输入与处理区分区 | [B07-C002 数组与槽位](../07-structures/002-array.md) |
| B07-C004-R01 | 节点按身份不按值布局 | [B07-C004 单链表与空指针](../07-structures/004-linked-list.md) |
| B07-C004-R02 | next 修改仅改一条边 | [B07-C004 单链表与空指针](../07-structures/004-linked-list.md) |
| B07-C004-R03 | null 是具名对象 | [B07-C004 单链表与空指针](../07-structures/004-linked-list.md) |
| B07-C004-R04 | 临时断链不代表删除 | [B07-C004 单链表与空指针](../07-structures/004-linked-list.md) |
| B07-C004-R05 | 输出头指针单独确认 | [B07-C004 单链表与空指针](../07-structures/004-linked-list.md) |
| B08-C004-R01 | 区间约定从头一致 | [B08-C004 二分查找](../08-algorithms/004-binary-search.md) |
| B08-C004-R02 | mid 计算独立可见 | [B08-C004 二分查找](../08-algorithms/004-binary-search.md) |
| B08-C004-R03 | 淘汰理由先于移动 | [B08-C004 二分查找](../08-algorithms/004-binary-search.md) |
| B08-C004-R04 | 空区间有画法 | [B08-C004 二分查找](../08-algorithms/004-binary-search.md) |
| B08-C004-R05 | 复杂度从候选数解释 | [B08-C004 二分查找](../08-algorithms/004-binary-search.md) |
| B08-C005-R01 | 扩张与统计分开 | [B08-C005 滑动窗口](../08-algorithms/005-sliding-window.md) |
| B08-C005-R02 | 一次收缩一项 | [B08-C005 滑动窗口](../08-algorithms/005-sliding-window.md) |
| B08-C005-R03 | 答案只在正确时机更新 | [B08-C005 滑动窗口](../08-algorithms/005-sliding-window.md) |
| B08-C005-R04 | 辅助统计具名 | [B08-C005 滑动窗口](../08-algorithms/005-sliding-window.md) |
| B08-C005-R05 | 同端点也能读 | [B08-C005 滑动窗口](../08-algorithms/005-sliding-window.md) |
| B08-C011-R01 | 先讲栈存什么 | [B08-C011 单调栈](../08-algorithms/011-monotonic-stack.md) |
| B08-C011-R02 | 判空在读栈顶之前 | [B08-C011 单调栈](../08-algorithms/011-monotonic-stack.md) |
| B08-C011-R03 | 一个 pop 对应一个结算 | [B08-C011 单调栈](../08-algorithms/011-monotonic-stack.md) |
| B08-C011-R04 | 相等条件不可含糊 | [B08-C011 单调栈](../08-algorithms/011-monotonic-stack.md) |
| B08-C011-R05 | 残留项说明含义 | [B08-C011 单调栈](../08-algorithms/011-monotonic-stack.md) |
| B08-C020-R01 | 发现与扩展是两种事件 | [B08-C020 BFS](../08-algorithms/020-bfs.md) |
| B08-C020-R02 | 出队与访问分步 | [B08-C020 BFS](../08-algorithms/020-bfs.md) |
| B08-C020-R03 | 逐个邻居判断 | [B08-C020 BFS](../08-algorithms/020-bfs.md) |
| B08-C020-R04 | 层边界与距离来源 | [B08-C020 BFS](../08-algorithms/020-bfs.md) |
| B08-C020-R05 | 空队列解释范围 | [B08-C020 BFS](../08-algorithms/020-bfs.md) |
| B08-C024-R01 | 选择与递归分开 | [B08-C024 回溯枚举](../08-algorithms/024-backtracking.md) |
| B08-C024-R02 | 终止与结果复制分开 | [B08-C024 回溯枚举](../08-algorithms/024-backtracking.md) |
| B08-C024-R03 | 剪枝展示具体约束 | [B08-C024 回溯枚举](../08-algorithms/024-backtracking.md) |
| B08-C024-R04 | 返回和撤销不是一步 | [B08-C024 回溯枚举](../08-algorithms/024-backtracking.md) |
| B08-C024-R05 | 递归树与调用栈区别 | [B08-C024 回溯枚举](../08-algorithms/024-backtracking.md) |
| B08-C026-R01 | 状态与输入分开 | [B08-C026 网格与路径 DP](../08-algorithms/026-grid-dp.md) |
| B08-C026-R02 | 边界初始化有依据 | [B08-C026 网格与路径 DP](../08-algorithms/026-grid-dp.md) |
| B08-C026-R03 | 读取依赖再计算 | [B08-C026 网格与路径 DP](../08-algorithms/026-grid-dp.md) |
| B08-C026-R04 | 遍历顺序和覆盖说明 | [B08-C026 网格与路径 DP](../08-algorithms/026-grid-dp.md) |
| B08-C026-R05 | 提取答案独立展示 | [B08-C026 网格与路径 DP](../08-algorithms/026-grid-dp.md) |
| B11-C012-R01 | 测事件顺序而非只有字段 | [B11-C012 步骤语义测试](../11-testing/012-semantic-tests.md) |
| B11-C012-R02 | 快照互不污染 | [B11-C012 步骤语义测试](../11-testing/012-semantic-tests.md) |
| B11-C012-R03 | 布局纯函数可复现 | [B11-C012 步骤语义测试](../11-testing/012-semantic-tests.md) |
| B11-C012-R04 | 最终状态有算法对照 | [B11-C012 步骤语义测试](../11-testing/012-semantic-tests.md) |
| B11-C012-R05 | 验证范围如实说明 | [B11-C012 步骤语义测试](../11-testing/012-semantic-tests.md) |
| B11-C013-R01 | 测 SVG 实际屏幕面积 | [B11-C013 视觉回归](../11-testing/013-visual-regression.md) |
| B11-C013-R02 | 测内容而非背景 | [B11-C013 视觉回归](../11-testing/013-visual-regression.md) |
| B11-C013-R03 | 屏幕字号乘总缩放 | [B11-C013 视觉回归](../11-testing/013-visual-regression.md) |
| B11-C013-R04 | 跳步和返回检查稳定性 | [B11-C013 视觉回归](../11-testing/013-visual-regression.md) |
| B11-C013-R05 | 跨尺寸与降级证据 | [B11-C013 视觉回归](../11-testing/013-visual-regression.md) |

## 实现与证据对应

- 坐标正逆、布局中心、端口：[coordinates.ts](../../templates/features/animation/coordinates.ts) / [坐标单测](../../templates/tests/unit/features/animation/coordinates.test.ts)。
- 完整场景边界：[sceneBounds.ts](../../templates/features/animation/sceneBounds.ts) / [边界单测](../../templates/tests/unit/features/animation/sceneBounds.test.ts)。
- 默认面积、文字屏幕字号、矩阵、镜头稳定、抽屉恢复：[浏览器几何测试](../../templates/tests/e2e/canvas-geometry.spec.ts)。
- 每个真实算法还必须新增本题的步骤语义测试；模板求和示例不能证明BFS、DP等算法已实现。
- 项目ANIMATION_SPEC记录规则ID、适用原因、步骤、测试/截图证据与结果；未执行保持待验证，不批量勾选通过。

## 本轮规则变更边界

实际SVG面积≥80%、目标85–90%+替代此前按62%/76%卡片高度衡量画布的规则；代码/数据默认按需抽屉。世界坐标与实际viewport分离；原1200×720只作为旧标签布局默认区域。已同步现行强约束、模板和AC/E2E，不以附录自行放宽或覆盖更高优先级要求。
