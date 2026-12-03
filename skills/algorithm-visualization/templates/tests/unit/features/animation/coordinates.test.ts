import { describe, expect, it } from 'vitest';
import {
  fitCamera, worldToViewport, viewportToWorld, clientToWorld,
  localToWorld, slotCenter, gridCenter, circlePorts, unionBounds
} from '../../../../features/animation/coordinates';

describe('统一坐标与镜头', () => {
  it('按完整边界等比 fit，四边保留可控屏幕边距且不拉伸', () => {
    const camera = fitCamera({ x: -100, y: 50, width: 600, height: 200 }, { width: 1000, height: 600 }, 24);
    expect(camera.scale).toBeCloseTo(952 / 600);
    const first = worldToViewport({ x: -100, y: 50 }, camera);
    const last = worldToViewport({ x: 500, y: 250 }, camera);
    expect(first.x).toBeCloseTo(24);
    expect(last.x).toBeCloseTo(976);
    expect(first.y).toBeGreaterThanOrEqual(24);
    expect(last.y).toBeLessThanOrEqual(576);
  });
  it('转换可逆，包括负坐标、非整数缩放和用户 zoom', () => {
    const camera = { x: 40, y: -12, scale: 1.37 };
    const zoom = { x: 90, y: 60, scale: 2.5 };
    const world = { x: -50, y: 210 };
    const viewed = worldToViewport(worldToViewport(world, camera), zoom);
    const restored = clientToWorld({ x: viewed.x + 100, y: viewed.y + 80 },
      { x: 100, y: 80, width: 800, height: 600 }, { width: 800, height: 600 }, camera, zoom);
    expect(restored.x).toBeCloseTo(world.x);
    expect(restored.y).toBeCloseTo(world.y);
    expect(viewportToWorld(worldToViewport(world, camera), camera).x).toBeCloseTo(world.x);
    expect(viewportToWorld(worldToViewport(world, camera), camera).y).toBeCloseTo(world.y);
  });
  it('非 1:1 client 与 viewBox 尺寸先换算再逆变换', () => {
    expect(clientToWorld({ x: 110, y: 70 }, { x: 10, y: 20, width: 200, height: 100 },
      { width: 400, height: 200 }, { x: 0, y: 0, scale: 2 })).toEqual({ x: 100, y: 50 });
  });
  it('隐藏容器、NaN、零缩放拒绝，而不是偷偷生成错误坐标', () => {
    expect(() => fitCamera({ x: 0, y: 0, width: 20, height: 20 }, { width: 0, height: 100 })).toThrow();
    expect(() => fitCamera({ x: NaN, y: 0, width: 20, height: 20 }, { width: 100, height: 100 })).toThrow();
    expect(() => viewportToWorld({ x: 1, y: 1 }, { x: 0, y: 0, scale: 0 })).toThrow();
  });
  it('局部原点只加一次，槽位和网格明确使用中心坐标', () => {
    expect(localToWorld({ x: 10, y: 20 }, { x: 100, y: 80 })).toEqual({ x: 110, y: 100 });
    expect(slotCenter({ x: 100, y: 50 }, 2, 80)).toEqual({ x: 260, y: 50 });
    expect(gridCenter({ x: 10, y: 20 }, 1, 2, { width: 40, height: 30 })).toEqual({ x: 110, y: 65 });
  });
  it('箭头端口落在节点外沿，重叠或非法半径必须处理', () => {
    expect(circlePorts({ x: 0, y: 0, radius: 20 }, { x: 100, y: 0, radius: 10 })).toEqual({
      from: { x: 22, y: 0 }, to: { x: 88, y: 0 }
    });
    expect(circlePorts({ x: 0, y: 0, radius: 20 }, { x: 10, y: 0, radius: 20 })).toBeNull();
    expect(() => circlePorts({ x: 0, y: 0, radius: -2 }, { x: 100, y: 0, radius: 20 })).toThrow();
  });
  it('空边界有确定 fallback，联合边界包含整个对象而不是只包含圆心', () => {
    expect(unionBounds([])).toEqual({ x: 0, y: 0, width: 1200, height: 720 });
    expect(unionBounds([{ x: -20, y: 10, width: 40, height: 50 }, { x: 90, y: -10, width: 30, height: 20 }]))
      .toEqual({ x: -20, y: -10, width: 140, height: 70 });
  });
});
