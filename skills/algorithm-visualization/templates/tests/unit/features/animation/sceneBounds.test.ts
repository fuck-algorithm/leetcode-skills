import { describe, expect, it } from 'vitest';
import { frameBounds, solutionBounds } from '../../../../features/animation/sceneBounds';
import type { CanvasFrame } from '../../../../types';
const empty = (): CanvasFrame => ({ nodes: [], edges: [], arrows: [], labels: [], notes: [] });
describe('场景边界', () => {
  it('所有步骤用联合边界，避免当前帧 fit 引发镜头跳动', () => {
    const a = empty(), b = empty();
    a.nodes = [{ id: 'a', label: '1', x: 100, y: 200 }];
    b.nodes = [{ id: 'a', label: '1', x: 800, y: 200 }];
    const bounds = solutionBounds([a, b]);
    expect(bounds.x).toBeLessThan(100);
    expect(bounds.x + bounds.width).toBeGreaterThan(800);
    expect(frameBounds(empty()).width).toBe(1200);
  });
  it('长标签、曲线和容器都进入完整边界', () => {
    const frame = empty();
    frame.nodes = [{ id: 'a', label: '1', x: 400, y: 300, badge: '指针', sublabel: '当前元素' }];
    frame.labels = [{ id: 'l', targetId: 'a', text: '当前操作', detail: '下一步写入', position: 'top' }];
    frame.containers = [{ id: 'q', kind: 'queue', x: 10, y: 10, width: 200, height: 100, items: [], capacity: 4 }];
    frame.arrows = [{ id: 'flow', from: { x: 0, y: 0 }, to: { x: 600, y: 0 }, text: '向目标写入', curve: -200 }];
    const bounds = frameBounds(frame);
    expect(bounds.y).toBeLessThanOrEqual(-400);
    expect(bounds.x).toBeLessThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeGreaterThanOrEqual(600);
  });
  it('边标签可扩展范围，缺失端点不生成错误边界', () => {
    const frame = empty();
    frame.nodes = [{ id: 'a', label: 'A', x: 10, y: 10 }, { id: 'b', label: 'B', x: 30, y: 10 }];
    frame.edges = [{ id: 'edge', from: 'a', to: 'b', label: '非常长的关系说明文字' },
      { id: 'bad', from: 'a', to: 'missing', label: '错误' }];
    expect(frameBounds(frame).width).toBeGreaterThan(100);
  });
});
