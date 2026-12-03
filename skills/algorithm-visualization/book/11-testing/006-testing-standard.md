# B11-C006 测试分层与验收标准

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：单元、集成、E2E、覆盖率及缺陷分级
> 迁移来源：[旧参考导航](../../references/03-testing-and-acceptance-standard.md) 全文。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

# 测试与验收标准（Skill 基线）

## 1. 测试分层

### 1.1 单元测试层（新增）

- 框架：Vitest + jsdom + @testing-library/react
- 目录：`tests/unit/`
- 目标：验证 hooks、输入校验、数据转换等纯逻辑
- 覆盖率门槛：lines >= 60%, functions >= 60%, branches >= 50%
- 覆盖率统计范围：`features/` 与 `services/`（UI 组件由 E2E 覆盖）
- 实测命令：`npm run test:coverage`（`qa:full` 已包含）
- 规则：新增 `features/` 或 `services/` 模块必须配套单元测试
- 动效层必须覆盖 `features/animation/motion.ts`：状态归一化、图例解析、指标推导、倍速/降级时长
- 渲染层必须覆盖 `features/animation/render/`：keyed join 复用、非法边/标签过滤、状态类名、箭头类型、降级模式
- 容器层必须覆盖 `features/animation/structures.ts`：栈底→栈顶 / 队首→队尾顺序、固定容量、空容器、出队补位与 ID 稳定
- 退场清理必须覆盖：切帧后旧节点/边/箭头/标签被移除、快速连续切换无残留、退场中同 ID 回归可复用（`fadeOutAndRemove`）

### 1.2 逻辑层（集成）

重点覆盖：
- 输入校验器（合法/非法边界）
- 随机数据生成器（约束符合）
- 分镜绑定（anchorId -> code lines）
- 缓存策略（TTL、fallback）

### 1.3 组件层（集成）

重点覆盖：
- 代码面板语言切换和持久化
- 控制面板快捷键和进度条拖拽
- 解法切换后重置逻辑

### 1.4 页面层（E2E）

重点覆盖：
- 页面首屏关键元素可见
- 输入、播放、拖拽、切换语言、切换解法全链路
- 外链行为（新标签）

## 2. 测试准入门槛（Entry Criteria）

进入验收测试前必须满足：

1. 关键需求功能已开发完成
2. 本地 dev 服务可访问
3. lint/type-check/build 通过
4. 至少 1 套可复现输入样例

## 3. 测试退出门槛（Exit Criteria）

通过验收必须满足：

1. P0/P1 缺陷为 0
2. 核心 e2e 用例通过率 100%
3. 验收清单 AC-001~AC-025 全部通过或有明确豁免
4. 最终判定模型 B1-B7 全部通过
5. `npm run test:coverage` 与 `npm run test:e2e` 均 exit code = 0
6. `npm run qa:repo` exit code = 0（GitHub 仓库英文描述与必需 Topics 已配置）
7. `npm run qa:guard` exit code = 0（含题目描述 `problemText.ts` 完整性校验）

## 4. 缺陷分级

- P0：页面不可用、崩溃、关键链路不可操作
- P1：核心功能存在明显错误（分镜错位、拖拽失效）
- P2：非核心体验问题（样式对齐、轻微视觉不一致）
- P3：优化建议

## 5. 验收证据要求

每次验收结果必须带证据：

1. 命令执行输出（lint/type-check/build/e2e）
2. 关键页面截图（首屏、播放中、切语言、切解法；相邻步骤叠加对比位置稳定性）
3. 动效证据（1x 播放录屏、reduced motion 截图、`docs/ANIMATION_SPEC.md`）
4. 仓库展示证据（英文默认 README 截图、语言切换、`npm run qa:repo` 输出）
5. 缺陷记录与修复说明
6. 验收轮次记录（Round N）及本轮结论（PASS/FAIL）

## 6. 强制回归触发条件

以下变更触发全量回归：

1. 画布渲染器改动（含容器、箭头、标签层）
2. 分镜绑定机制改动
3. 控制面板交互改动
4. 缓存策略改动

## 7. 失败闭环循环（强制）

当任一 Blocking Gate 失败时，必须进入闭环循环：

1. 记录失败证据：命令输出、trace、截图、复现输入
2. 失败分级：P0/P1/P2/P3
3. 根因定位：实现缺陷 / 测试脚本缺陷 / 环境问题
4. 修复并回归：先跑受影响集，再跑核心冒烟必过集合
5. 更新验收报告：记录本轮失败项、修复动作、复测结果
6. 重新执行最终判定模型（B1-B7）

补充规则：

- 同一 flaky 用例最多重试 2 次；仍失败按真实缺陷处理
- 禁止跳过失败 Gate 直接结束任务
- 循环终止条件只有一个：最终结论为 PASS
