import type { CanvasFrame } from '../../types';
import { placeLabels, rectAt } from './layout';
import { measureTextWidth } from './text';
import { unionBounds, type Rect } from './coordinates';

/** Includes labels, badges, container titles, curve control points and arrow text.
 * Conservative estimate; actual browser text bounds still require visual/E2E review.
 */
export function frameBounds(frame: CanvasFrame): Rect {
  const rects: Rect[] = frame.nodes.map(node => {
    const radius = node.radius ?? 24;
    const width = Math.max(radius * 2 + 16, measureTextWidth(node.badge ?? '', 10), measureTextWidth(node.sublabel ?? '', 10));
    return { x: node.x - width / 2, y: node.y - radius - 26, width, height: radius * 2 + 54 };
  });
  for (const container of frame.containers ?? []) rects.push({ x: container.x - 8, y: container.y - 40,
    width: container.width + 16, height: container.height + 56 });
  const placements = placeLabels(frame.labels, new Map(frame.nodes.map(node => [node.id, node])), { containers: frame.containers, bounds: frame.layoutBounds });
  for (const label of placements.values()) rects.push(rectAt(label, label));
  for (const arrow of frame.arrows) {
    const dx = arrow.to.x - arrow.from.x, dy = arrow.to.y - arrow.from.y;
    const length = Math.hypot(dx, dy) || 1, curve = arrow.curve ?? 0;
    const control = { x: (arrow.from.x + arrow.to.x) / 2 - dy / length * curve * 2,
      y: (arrow.from.y + arrow.to.y) / 2 + dx / length * curve * 2 };
    const points = [arrow.from, arrow.to, control];
    const minX = Math.min(...points.map(p => p.x)), minY = Math.min(...points.map(p => p.y));
    rects.push({ x: minX - 10, y: minY - 10, width: Math.max(...points.map(p => p.x)) - minX + 20,
      height: Math.max(...points.map(p => p.y)) - minY + 20 });
    const t = Math.min(1, Math.max(0, arrow.labelPosition ?? 0.5));
    const labelX = (1 - t) ** 2 * arrow.from.x + 2 * (1 - t) * t * control.x + t * t * arrow.to.x;
    const labelY = (1 - t) ** 2 * arrow.from.y + 2 * (1 - t) * t * control.y + t * t * arrow.to.y;
    const width = measureTextWidth(arrow.text ?? '', 14) + 16;
    rects.push({ x: labelX + (arrow.labelOffset?.x ?? 0) - width / 2,
      y: labelY + (arrow.labelOffset?.y ?? -10) - 18, width, height: 30 });
  }
  // Structural edge labels also count, not just their endpoint circles.
  for (const edge of frame.edges) {
    if (!edge.label) continue;
    const from = frame.nodes.find(node => node.id === edge.from), to = frame.nodes.find(node => node.id === edge.to);
    if (!from || !to) continue;
    const width = measureTextWidth(edge.label, 12) + 16;
    rects.push({ x: (from.x + to.x) / 2 - width / 2, y: (from.y + to.y) / 2 - 30, width, height: 32 });
  }
  return unionBounds(rects);
}
export function solutionBounds(frames: CanvasFrame[]): Rect {
  return unionBounds(frames.map(frameBounds));
}
