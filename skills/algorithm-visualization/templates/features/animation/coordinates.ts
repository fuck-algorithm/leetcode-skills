/** World units are independent of CSS pixels; only this module owns conversions. */
export type Point = { x: number; y: number };
export type Rect = Point & { width: number; height: number };
export type Size = { width: number; height: number };
export type Camera = Point & { scale: number };
const IDENTITY: Camera = { x: 0, y: 0, scale: 1 };
function finite(...values: number[]) {
  if (!values.every(Number.isFinite)) throw new Error('坐标必须是有限数值');
}
function validSize(size: Size) {
  finite(size.width, size.height);
  if (size.width <= 0 || size.height <= 0) throw new Error('尺寸必须大于 0；隐藏容器请等待 ResizeObserver');
}
function validCamera(camera: Camera) {
  finite(camera.x, camera.y, camera.scale);
  if (camera.scale <= 0) throw new Error('镜头缩放必须大于 0');
}
export function unionBounds(rects: Rect[]): Rect {
  if (!rects.length) return { x: 0, y: 0, width: 1200, height: 720 };
  for (const rect of rects) {
    finite(rect.x, rect.y, rect.width, rect.height);
    if (rect.width < 0 || rect.height < 0) throw new Error('边界尺寸不能为负');
  }
  const x = Math.min(...rects.map(rect => rect.x));
  const y = Math.min(...rects.map(rect => rect.y));
  return { x, y,
    width: Math.max(...rects.map(rect => rect.x + rect.width)) - x,
    height: Math.max(...rects.map(rect => rect.y + rect.height)) - y };
}
/** Fit once per solution/input/viewport, not once per algorithm step. Padding is CSS px. */
export function fitCamera(bounds: Rect, viewport: Size, padding = 24): Camera {
  validSize(viewport); finite(bounds.x, bounds.y, bounds.width, bounds.height, padding);
  if (bounds.width <= 0 || bounds.height <= 0 || padding < 0 ||
      viewport.width <= padding * 2 || viewport.height <= padding * 2) throw new Error('无法容纳内容与安全边距');
  const scale = Math.min((viewport.width - padding * 2) / bounds.width, (viewport.height - padding * 2) / bounds.height);
  return { scale, x: (viewport.width - bounds.width * scale) / 2 - bounds.x * scale,
    y: (viewport.height - bounds.height * scale) / 2 - bounds.y * scale };
}
export function worldToViewport(point: Point, camera: Camera): Point {
  validCamera(camera); finite(point.x, point.y);
  return { x: point.x * camera.scale + camera.x, y: point.y * camera.scale + camera.y };
}
export function viewportToWorld(point: Point, camera: Camera): Point {
  validCamera(camera); finite(point.x, point.y);
  return { x: (point.x - camera.x) / camera.scale, y: (point.y - camera.y) / camera.scale };
}
/** Assumes viewBox origin (0,0), same aspect ratio as CSS viewport (no letterboxing). */
export function clientToWorld(client: Point, clientRect: Rect, viewBox: Size, camera: Camera, zoom = IDENTITY): Point {
  validSize(clientRect); validSize(viewBox); finite(client.x, client.y, clientRect.x, clientRect.y);
  const viewport = { x: (client.x - clientRect.x) * viewBox.width / clientRect.width,
    y: (client.y - clientRect.y) * viewBox.height / clientRect.height };
  return viewportToWorld(viewportToWorld(viewport, zoom), camera);
}
export function localToWorld(local: Point, origin: Point): Point {
  finite(local.x, local.y, origin.x, origin.y);
  return { x: local.x + origin.x, y: local.y + origin.y };
}
/** origin is the CENTER of slot 0. Never reindex identity after removal. */
export function slotCenter(origin: Point, index: number, pitch: number): Point {
  finite(index, pitch);
  if (!Number.isInteger(index) || index < 0 || pitch <= 0) throw new Error('槽位索引/间距非法');
  return localToWorld({ x: index * pitch, y: 0 }, origin);
}
/** origin is the TOP LEFT outer corner of the grid, rows go down, columns go right. */
export function gridCenter(origin: Point, row: number, col: number, cell: Size): Point {
  validSize(cell);
  if (![row, col].every(value => Number.isInteger(value) && value >= 0)) throw new Error('行列索引非法');
  return localToWorld({ x: (col + 0.5) * cell.width, y: (row + 0.5) * cell.height }, origin);
}
export function circlePorts(from: Point & { radius: number }, to: Point & { radius: number }, gap = 2) {
  finite(from.x, from.y, from.radius, to.x, to.y, to.radius, gap);
  if (from.radius < 0 || to.radius < 0 || gap < 0) throw new Error('半径/间距不能为负');
  const dx = to.x - from.x, dy = to.y - from.y, length = Math.hypot(dx, dy);
  if (length <= from.radius + to.radius + gap * 2) return null;
  return { from: { x: from.x + dx / length * (from.radius + gap), y: from.y + dy / length * (from.radius + gap) },
    to: { x: to.x - dx / length * (to.radius + gap), y: to.y - dy / length * (to.radius + gap) } };
}
