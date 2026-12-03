# B13-C004 链表反转全案例

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready；适用范围：LeetCode 206 风格的三节点迭代反转设计示例；这是可复现的设计/测试蓝图，不是模板已实现的功能。

## 1. 本例目标与输入

前置：[反转与重连配方](../08-algorithms/008-linked-list-reversal.md)、[元素字典](../05-visual-language/009-element-design.md)、[结果表达](../05-visual-language/006-results.md)。

学习目标：理解“为什么必须先保存后继”，能够在断链中间态指出未处理节点仍从哪里可达。不要把目标简化成“最后箭头反过来了”。

输入身份和值：A(1)、B(2)、C(2)，原结构 `A→B→C→null`，head=A。B 与 C 值相等而身份不同，专门验证不能按值建 key。

期望返回身份 C；沿 next 输出 `C→B→A→null`，值序列 `[2,2,1]`。原始 head 引用仍可为 A，函数返回值为 C，不隐式声称修改了外部 head 变量。

实际代码及 anchor：

```text
init:     prev = null; curr = head
check:    while curr != null:
save:         next = curr.next
rewire:       curr.next = prev
prev:         prev = curr
advance:      curr = next
return:   return prev
```

`save` 一行拆为只读教学读数和保存引用两事件；前者不生成额外算法变量。done 总结仍绑定 return，不虚构一行代码。

## 2. 元素字典与布局蓝图

以下是世界坐标示例，不是所有屏幕的固定像素布局。实际 SVG rect、相机、有效字号仍按[统一坐标](../06-layout/013-coordinate-system.md)实测。

| ID/区域 | 表示对象 | 内容和端点 | 生命周期 |
| --- | --- | --- | --- |
| node:A/B/C | 原链表三个数据身份 | A值1、B值2、C值2；各有 next 出口 | 全程保留，不因断边退场 |
| null-zone | 空引用目标，不是数据节点 | `null`，箭头终点可共用，指针名分开 | 全程保留，不参与节点数 |
| ptr:prev | 已反转部分头 | `prev`→真实身份/null | 初始即存在，按 move 更新 |
| ptr:curr | 未处理部分头 | `curr`→真实身份/null | 终止仍显示 curr=null |
| ptr:next | 保存后继 | 初始“尚未赋值”；之后引用对象/null | 保存后不自动清空 |
| edge:A/B/C:next | 各源节点 next 字段 | 目标变时保留源字段 ID；标 next | 每步按完整映射渲染 |
| condition | while 判断卡 | `curr != null`、实际 curr、true/false | 仅本事件结论，不能残留为当前判断 |
| delta | 本步动作说明 | 如 `B.next:C→A` | 只显示当前事件 |
| return-zone | 函数输出 | 初始“等待返回”；返回时 head=C | 不复制一套值节点冒充新链 |
| legend/caption | 图例与解说 | operation、焦点和原因 | 常驻，不算业务节点 |

建议主节点中心为 A(260,300)、B(520,300)、C(780,300)，null 区在(1010,300)；实际半径、端口和路径由布局工具求得。prev/curr 指针使用不同上方通道，next 使用下方通道；同指向 B 时不能覆盖名字。条件/动作卡放在独立可测量区域，返回区在主结构下方。

区域应先容纳最长的 `C.next:null→B` 与最后 `C→B→A→null` 摘要，再 fitCamera；不要为初始画面单独缩放，导致最后一轮镜头跳变。

## 3. 记号与完整状态表

`∅` 表示 null，`未赋值`不是 null；edges 列按 `A.next / B.next / C.next` 顺序列出所有真实目标。next 列是程序引用，不是节点内的 next 字段。读取帧只增加说明，不改变该引用。

所有帧数据节点集合都是 `{A,B,C}`，值都是 `{A:1,B:2,C:2}`，head=A，且坐标不变。表中这些常量省略重复打印；运行时每个快照必须实际携带完整可观察状态，不使用“沿用上一帧”的增量重放。

| step | operation | prev | curr | next | edges（A/B/C） | 返回区 | 本步唯一事实 / anchor |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | init | ∅ | A | 未赋值 | B / C / ∅ | 等待返回 | 原链与空反转区，解释三引用 / init |
| 1 | compare | ∅ | A | 未赋值 | B / C / ∅ | 等待返回 | A!=null 为 true / check |
| 2 | read | ∅ | A | 未赋值 | B / C / ∅ | 等待返回 | 读到 A.next=B，尚未保存 / save |
| 3 | update | ∅ | A | B | B / C / ∅ | 等待返回 | next:未赋值→B / save |
| 4 | update | ∅ | A | B | ∅ / C / ∅ | 等待返回 | A.next:B→null / rewire |
| 5 | move | A | A | B | ∅ / C / ∅ | 等待返回 | prev:null→A，curr仍为A / prev |
| 6 | move | A | B | B | ∅ / C / ∅ | 等待返回 | curr:A→B / advance |
| 7 | compare | A | B | B | ∅ / C / ∅ | 等待返回 | B!=null 为 true / check |
| 8 | read | A | B | B | ∅ / C / ∅ | 等待返回 | 读到 B.next=C，next仍为B / save |
| 9 | update | A | B | C | ∅ / C / ∅ | 等待返回 | next:B→C / save |
| 10 | update | A | B | C | ∅ / A / ∅ | 等待返回 | B.next:C→A / rewire |
| 11 | move | B | B | C | ∅ / A / ∅ | 等待返回 | prev:A→B / prev |
| 12 | move | B | C | C | ∅ / A / ∅ | 等待返回 | curr:B→C / advance |
| 13 | compare | B | C | C | ∅ / A / ∅ | 等待返回 | C!=null 为 true / check |
| 14 | read | B | C | C | ∅ / A / ∅ | 等待返回 | 读到 C.next=null，next仍为C / save |
| 15 | update | B | C | ∅ | ∅ / A / ∅ | 等待返回 | next:C→null / save |
| 16 | update | B | C | ∅ | ∅ / A / B | 等待返回 | C.next:null→B / rewire |
| 17 | move | C | C | ∅ | ∅ / A / B | 等待返回 | prev:B→C / prev |
| 18 | move | C | ∅ | ∅ | ∅ / A / B | 等待返回 | curr:C→null / advance |
| 19 | compare | C | ∅ | ∅ | ∅ / A / B | 等待返回 | null!=null 为 false / check |
| 20 | return | C | ∅ | ∅ | ∅ / A / B | C | 返回prev=C，不是原head=A / return |
| 21 | done | C | ∅ | ∅ | ∅ / A / B | C | 总结输出身份顺序和值序列 / return |

21 号帧的新增信息是结果顺序与身份/值的对应；若实现已在 return 帧完整给出这些内容，可省去重复 done。22 帧是本例粒度，不是所有反转输入的固定步数。

## 4. 关键画面的流向与解说

| step | 焦点 / 比较对象 | 必须可见的线索 | 示例解说 |
| --- | --- | --- | --- |
| 2 | A | A.next字段→读数区，标“读取后继B” | 先查看A的后继，避免改边后找不到剩余链。 |
| 3 | next引用区 | 读数B→next区；next指向B | 把后继B保存到next，此时还没有改A.next。 |
| 4 | A | 真实A→null的next边；`B→null`旧新说明 | A.next改为null；剩余B→C仍由next保留。 |
| 5 | prev引用区 | prev→A，curr→A共点但标签分开 | prev移到A，表示反转部分目前只有A。 |
| 9 | next引用区 | B.next字段→next区；`B→C` | 保存C，避免下一步把B.next改向A后丢失C。 |
| 10 | B | 真实B→A；`B.next:C→A` | B接到已反转的A之前，C仍可从next找到。 |
| 16 | C | 真实C→B；`C.next:null→B` | C接到B之前，反向链已经连通。 |
| 19 | 条件卡 | `curr=null；curr!=null=false` | 没有未处理节点，循环结束。 |
| 20 | 返回区 | prev/C→返回区，标“返回新头C” | 返回C作为新头；原head仍指向尾节点A。 |

其余步骤同样按实际对象和旧→新填写，不用“继续处理”替代。current 每帧最多一个，比较对象最多两个；null 不伪装成数据节点。旧焦点按留痕规则处理，最终链用 path/done 表示确认结果。

## 5. 中间态正确性解释

- step4：从 curr=A 已到不了B，但 next=B 能找到B/C；没有节点丢失。
- step10：从 curr=B 走到A，从 next=C找到C；此时不能断言 curr 链仍是原后缀。
- step12：循环头不变量恢复，prev=B→A，curr=C，二者不相交且覆盖全部输入。
- step18：prev=C→B→A，curr=null，未处理部分为空。

因此不变量测试必须区分循环头与重连中间态，不能用一个错误的“每帧双链不相交”断言否定正确算法。

## 6. 测试蓝图（需在生成项目中实现并执行）

以下是期望断言，不是已运行测试结果。应先为真实步骤生成器写红灯测试，再实现：

| 对象 | 断言 |
| --- | --- |
| 读/保存 | step2 next未赋值；step3 next=B；step8 next仍B；step9 next=C |
| 单边写回 | step3→4仅A.next变；9→10仅B.next变；15→16仅C.next变 |
| 独立移动 | step5只改prev；step6只改curr；edges不变 |
| 终止 | step19条件false且无非法curr.next读取；随后返回C |
| 稳定身份 | 全帧A/B/C各一个；B和C都值2但ID不同；坐标相同 |
| 可达性 | 每个断链中间态，从prev/curr/next的有效引用可达集合覆盖全部节点 |
| 输出对照 | 遍历返回头得到身份[C,B,A]和值[2,2,1]，无环，A.next=null |
| 快照隔离 | 改后帧边表/指针/标签不影响之前快照 |

不要把“steps.length===22”作为主要正确性标准；允许粒度不同，必须保证因果顺序和中间状态语义等价。

## 7. 浏览器审查脚本

1. 在1366×768、1920×1080默认全览检查SVG面积、字体和所有区域。
2. 暂停step4，不打开代码，请审查者指出B/C在哪里，为什么未丢失。
3. 暂停step5/11，确认共点指针两名可读。
4. 执行10→2→19→9→0→20随机跳步，确认边、指针、条件卡、返回区无未来残留。
5. reduced motion 重复相同序列；没有飞行动画时仍能说出改了哪条边。
6. 1x完整播放，确认有读完条件和找到箭头端点的停留时间。

记录每次操作的样例、解法、step、截图/录屏路径和结论；截图存在不自动代表教学通过。

## 8. 边界、反例与扩展

- 空链：若题目允许，init→compare false→return null；不虚构一轮处理。
- 单节点：旧next与新next都为null，但“保存后继、推进引用、检查终止”仍有真实教学事实。
- 两节点同值：按身份反转；结果值相同不代表没有重连。
- 环形输入：不属于本例合法输入，不能靠本算法跑到“完整演示”再宣称成功。
- 局部反转：需展示区间前驱/后继，额外接边逐条成步；不能只删除区间外节点套本例。
- 递归反转：另有递归进入、子结果返回和回连时序，不冒充本例的prev/curr循环。

修改本例时同步检查算法配方、元素字典、分镜模板入口及目录。本案例不新增AC编号，也不替代实际项目的B1–B7验收。
