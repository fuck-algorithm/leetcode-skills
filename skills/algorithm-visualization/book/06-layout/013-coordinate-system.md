# B06-C013 统一坐标与结构布局

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready；本章每条规则包含执行方法、具体示例和验收方式。

## 适用范围与前置条件

五个坐标空间有边界；原点只加一次；中心和外框角点显式命名；禁止混入设备像素比；复制统一工具而非重写公式。前置依赖见 catalog；与现行强约束共同执行。

## B06-C013-R01 五个坐标空间有边界

**执行约定：** 屏幕 client、SVG viewport、用户 zoom、世界、结构 local 分开；算法快照仅存世界坐标，DOM padding 不加进数据。

**示例/反例：** client=(500,300) 不可直接赋给 node.x/y；用 clientToWorld 或 DOMMatrix 逆变换。

**验证证据：** 屏幕→世界→屏幕往返误差≤0.01px。

## B06-C013-R02 原点只加一次

**执行约定：** 结构局部点转换到世界时只加结构 origin 一次；节点、边、标签与容器必须采用同一个空间。

**示例/反例：** createQueue 返回世界坐标后不能再套 translate(queue.x,queue.y)。

**验证证据：** 平移整个结构100单位，所有端点同步平移100。

## B06-C013-R03 中心和外框角点显式命名

**执行约定：** node.x/y 是圆心；container.x/y 是外框左上角；gridOrigin 是网格左上，slotOrigin 是首槽中心。

**示例/反例：** gridCenter(origin,row,col,cell) 自动加半格。

**验证证据：** 首格中心应在 origin+(w/2,h/2)，不是 origin。

## B06-C013-R04 禁止混入设备像素比

**执行约定：** SVG viewBox 和 getBoundingClientRect 使用 CSS 像素；devicePixelRatio 仅用于位图 backing store，不乘进 SVG 坐标。

**示例/反例：** Retina 屏 node.x 仍为 100，不是 200。

**验证证据：** DPR1/DPR2 同样本布局屏幕尺寸一致。

## B06-C013-R05 复制统一工具而非重写公式

**执行约定：** 脚手架内置 coordinates.ts；slotCenter/gridCenter/circlePorts/fitCamera 为共同入口，新增解法先复用。

**示例/反例：** 参考本章下方接入代码，缺少 API 时先补纯函数和测试。

**验证证据：** 坐标工具单测、模板 type-check 与浏览器 E2E 全通过。

## 交付要求

将本章适用规则映射到实际分镜、代码和测试；不适用项写明原因。未执行验证不得标通过。通用方法不能代替本题的真实数值、边界样例和逐帧审查。

## 可直接复用的参考实现

实现随脚手架自动复制，不需要从文章手抄：

- [coordinates.ts](../../templates/features/animation/coordinates.ts)：纯函数、输入校验和正逆变换。
- [sceneBounds.ts](../../templates/features/animation/sceneBounds.ts)：完整快照及整个解法的联合边界。
- [VisualizationCanvas.tsx](../../templates/components/canvas/VisualizationCanvas.tsx)：ResizeObserver 与两层 g 的可运行接法。
- [坐标测试](../../templates/tests/unit/features/animation/coordinates.test.ts)：负坐标、非整数缩放、屏幕偏移、隐藏容器和端口。

```ts
import { slotCenter, circlePorts, fitCamera } from './features/animation/coordinates';
import { solutionBounds } from './features/animation/sceneBounds';

// 世界坐标，只在布局阶段计算。不是 CSS px，也不乘 DPR。
const a = { ...slotCenter({ x: 160, y: 240 }, 0, 120), radius: 24 };
const b = { ...slotCenter({ x: 160, y: 240 }, 1, 120), radius: 24 };
const ports = circlePorts(a, b); // null 表示重叠，必须调整布局，不画零长线
// 所有帧统一 fit，viewport 来自 SVG 的实际 CSS rect；padding 是屏幕 px。
const camera = fitCamera(solutionBounds(solution.steps.map(s => s.frame)), viewport, 24);
// <svg viewBox={`0 0 ${viewport.width} ${viewport.height}`}>
//   <g className="user-zoom">          // 仅 D3 更新
//     <g transform={`translate(${camera.x},${camera.y}) scale(${camera.scale})`}>
//       ...全部世界坐标图层...
//     </g>
//   </g>
// </svg>
```

### 矩阵与适用边界

上述 `clientToWorld` 适用于 viewBox 原点为0、viewBox 与 CSS rect 等比例且无 letterbox 的模板。模板内标题覆盖区预留28屏幕像素，camera对象本身已包含此y偏移，因此逆转换直接使用同一对象，不可再加一次；复制实现时不能只改绘图transform而忘记拾取。更一般的嵌套 SVG、CSS transform、非零 viewBox 或 preserveAspectRatio 留边，直接使用最终场景矩阵：

```ts
function pointerInScene(event: PointerEvent, scene: SVGGElement) {
  const matrix = scene.getScreenCTM();
  if (!matrix || Math.abs(matrix.a * matrix.d - matrix.b * matrix.c) < 1e-12) {
    throw new Error('场景未挂载或矩阵不可逆');
  }
  return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
}
```

不要再手动减 header/padding；getScreenCTM 已包含它们。CSS 像素与浏览器 page/client 区别、旋转矩阵以及用户缩放都应交给矩阵处理。DOM API 只在浏览器挂载后调用。

### 参考代码不保证什么

sceneBounds 的字体宽度是保守估算，不是浏览器真实排版；不自动解决所有标签交叉、语义错误或超大输入。当前 placeLabels 默认安全区为1200×720世界坐标；更大/负坐标场景必须传入对应边界（见实现），不能继续把标签钳回旧画布。复杂图/树先生成确定性结构坐标，再使用这套镜头，不用 fit 掩盖结构重叠。
