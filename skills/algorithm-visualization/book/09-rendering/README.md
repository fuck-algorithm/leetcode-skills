# B09 动画与渲染实现

[返回全书目录](../README.md)

快照契约、D3 分层、动效、退场与降级

## 章节树

- [B09-C001 动画步骤与画布数据契约](001-snapshot-contract.md) — AlgorithmStep、节点、边、箭头与 frame 字段的要求
- [B09-C002 运动语法与播放节奏](002-motion-grammar.md) — enter/update/exit 动作、缓动、时长与倍速节奏
- [B09-C003 分层与 keyed data join](003-keyed-join.md) — 分层与 keyed data join的模板实现契约
- [B09-C004 节点状态与更新](004-nodes.md) — 节点状态与更新的模板实现契约
- [B09-C005 边的裁剪与更新](005-edges.md) — 边的裁剪与更新的模板实现契约
- [B09-C006 箭头路径、动效与文字](006-arrows.md) — 箭头路径、动效与文字的模板实现契约
- [B09-C007 标注尺寸、定位与避让](007-labels.md) — 标注尺寸、定位与避让的模板实现契约
- [B09-C008 Reduced motion 降级](008-reduced-motion.md) — Reduced motion 降级的模板实现契约
- [B09-C009 过渡中断与跳步](009-interruption-seek.md) — 最新目标优先、命名过渡取消、异步版本失效及运行时motion模式切换
- B09-C010 身份与复制 **[规划中，无正文]** — 节点、槽位和数据复制的 ID 策略
- [B09-C011 退场生命周期](011-exit-lifecycle.md) — 退出与有效语义集合分离、同key重入、父子过渡和空目标清理
- B09-C012 渲染器接口 **[规划中，无正文]** — 分层边界与错误数据防御

## 定位与阅读

先按目录或检索命中章节，再读取其前置依赖。planned 条目只用于排期，不得据此宣称功能或规范已经实现。
