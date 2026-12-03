import type { CanvasFrame, LocalizedText } from '../../../types';
import { MOTION, motionDuration } from '../motion';
import type { LayerSelection } from './common';
import { renderArrows } from './arrows';
import { renderContainers } from './containers';
import { renderEdges } from './edges';
import { renderLabels } from './labels';
import { renderNodes } from './nodes';

const localized = (value: LocalizedText, locale: 'en' | 'zh-CN') => typeof value === 'string' ? value : value[locale];

/**
 * 单帧渲染入口：分层 keyed join + 过渡。
 * 必须在画布挂载后调用；每帧只更新有变化的元素，不做整屏重建。
 */
export function renderFrame(
  layer: LayerSelection,
  frame: CanvasFrame,
  speed: number,
  reduced: boolean,
  locale: 'en' | 'zh-CN' = 'zh-CN'
): void {
  const visibleFrame = locale === 'en'
    ? {
        ...frame,
        nodes: frame.nodesEn ?? frame.nodes,
        arrows: frame.arrowsEn ?? frame.arrows.map(arrow => ({ ...arrow, text: arrow.text ? localized(arrow.text, locale) : undefined })),
        labels: (frame.labelsEn ?? frame.labels).map(label => ({ ...label, text: localized(label.text, locale), detail: label.detail ? localized(label.detail, locale) : undefined }))
      }
    : frame;
  const nodeById = new Map(visibleFrame.nodes.map((node) => [node.id, node]));
  const timing = {
    enterMs: motionDuration(MOTION.enterMs, speed, reduced),
    updateMs: motionDuration(MOTION.updateMs, speed, reduced),
    exitMs: motionDuration(MOTION.exitMs, speed, reduced),
    arrowMs: motionDuration(MOTION.arrowMs, speed, reduced),
    reduced
  };

  renderContainers(layer.select<SVGGElement>('.layer-containers'), frame.containers ?? [], timing);
  renderEdges(layer.select<SVGGElement>('.layer-edges'), frame.edges, nodeById, timing);
  renderArrows(layer.select<SVGGElement>('.layer-arrows'), visibleFrame.arrows, timing, locale);
  renderNodes(layer.select<SVGGElement>('.layer-nodes'), visibleFrame.nodes, timing, locale);
  renderLabels(
    layer.select<SVGGElement>('.layer-labels'),
    visibleFrame.labels,
    nodeById,
    timing,
    frame.containers ?? [],
    frame.layoutBounds
  );
}
