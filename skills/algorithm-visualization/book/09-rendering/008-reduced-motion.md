# B09-C008 Reduced motion 降级

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：Reduced motion 降级的模板实现契约
> 迁移来源：[旧参考导航](../../references/08-animation-motion-design.md) §6.7。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

### 6.7 reduced motion

```ts
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const updateMs = reduced ? 0 : 360;
```

- JS 侧所有过渡时长置 0；CSS 侧同时用 `@media (prefers-reduced-motion: reduce)` 关闭 `transition/animation`。
- 关闭动画后，状态仍要正确切换、解说仍要更新——reduced motion 不是 reduced information。
