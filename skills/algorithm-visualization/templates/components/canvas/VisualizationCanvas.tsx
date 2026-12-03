import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import type { AlgorithmStep, ProblemData, SolutionDefinition } from '../../types';
import {
  deriveMetrics,
  operationLabel,
  prefersReducedMotion,
  resolveLegend
} from '../../features/animation/motion';
import { renderFrame } from '../../features/animation/render/renderFrame';
import { fitCamera } from '../../features/animation/coordinates';
import { solutionBounds } from '../../features/animation/sceneBounds';

type Props = {
  locale: 'en' | 'zh-CN';
  data: ProblemData | null;
  step: AlgorithmStep;
  solution: SolutionDefinition;
  speed?: number;
};

const MARKERS = [
  { id: 'flow-arrow', color: '#2f9e7d' },
  { id: 'transfer-arrow', color: '#b07a12' },
  { id: 'return-arrow', color: '#18765a' },
  { id: 'pointer-arrow', color: '#6b7f79' }
] as const;

export function VisualizationCanvas({ locale, data, step, solution, speed = 1 }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const sceneRef = useRef<SVGGElement | null>(null);
  const zoomLayerRef = useRef<SVGGElement | null>(null);
  const [viewport, setViewport] = useState({ width: 1200, height: 720 });
  const bounds = useMemo(() => solutionBounds(solution.steps.map(item => item.frame)), [solution]);
  const camera = useMemo(() => {
    const fitted = fitCamera(bounds, { width: viewport.width, height: viewport.height - 28 }, 24);
    return { ...fitted, y: fitted.y + 28 };
  }, [bounds, viewport]);

  const summary = useMemo(
    () => `${locale === 'en' ? solution.nameEn ?? solution.name : solution.name} - ${locale === 'en' ? 'Step' : '步骤'} ${step.id + 1}: ${locale === 'en' ? step.titleEn ?? step.title : step.title}`,
    [locale, solution.name, solution.nameEn, step.id, step.title, step.titleEn]
  );
  const legend = useMemo(() => resolveLegend(step.frame, locale), [step.frame, locale]);
  const metrics = useMemo(() => deriveMetrics(step.frame, locale), [step.frame, locale]);
  const operation = operationLabel(step.operation, locale);
  const narration = locale === 'en'
    ? step.narrationEn ?? step.descriptionEn ?? ''
    : step.narration ?? step.description;
  const localize = (value: string | { 'zh-CN': string; en: string }) => typeof value === 'string' ? value : value[locale];
  const notes = locale === 'en' ? step.frame.notesEn ?? [] : step.frame.notes;
  const t = (english: string, chinese: string) => locale === 'en' ? english : chinese;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof ResizeObserver === 'undefined') {
      return;
    }
    const update = () => {
      const rect = svg.getBoundingClientRect();
      if (rect.width > 48 && rect.height > 48) setViewport({ width: rect.width, height: rect.height });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current || !zoomLayerRef.current) {
      return;
    }

    const svg = d3.select(svgRef.current);
    const zoomLayer = d3.select(zoomLayerRef.current);

    const zoom = d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.4, 2.5]).on('zoom', (event) => {
      zoomLayer.attr('transform', event.transform.toString());
    });

    svg.call(zoom as never);
    svg.call(zoom.transform as never, d3.zoomIdentity);
    return () => { svg.on('.zoom', null); };
  }, [solution.id]);

  useEffect(() => {
    if (!sceneRef.current) {
      return;
    }

    renderFrame(
      d3.select(sceneRef.current),
      step.frame,
      speed,
      prefersReducedMotion(),
      locale
    );
  }, [step, speed, locale]);

  return (
    <div
      className="canvas-card"
      data-testid="visualization-canvas"
      data-step-id={step.id}
      data-operation={step.operation ?? ''}
    >
      <div className="canvas-title" data-testid="canvas-title">
        <span className="canvas-title-text">{summary}</span>
        {step.operation ? (
          <span className="operation-badge" data-testid="operation-badge" data-operation={step.operation}>
            {operation}
          </span>
        ) : null}
      </div>

      <svg
        ref={svgRef}
        data-testid="canvas-svg"
        className="viz-canvas"
        viewBox={`0 0 ${viewport.width} ${viewport.height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {MARKERS.map((marker) => (
            <marker
              key={marker.id}
              id={marker.id}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" fill={marker.color} />
            </marker>
          ))}
        </defs>
        <g ref={zoomLayerRef} className="zoom-layer">
          <rect className="canvas-backdrop" x={-2000} y={-2000} width={5200} height={4720} />
          <g ref={sceneRef} className="scene-camera" data-testid="scene-camera"
            transform={`translate(${camera.x},${camera.y}) scale(${camera.scale})`}>
          <g className="layer-containers" />
          <g className="layer-edges" />
          <g className="layer-arrows" />
          <g className="layer-nodes" />
          <g className="layer-labels" />
          </g>
        </g>
      </svg>

      <div className="canvas-caption">
        <p className="caption-text" data-testid="step-narration">
          {narration}
        </p>
        <div className="canvas-notes" data-testid="canvas-notes">
          {notes.map((note, index) => (
            <span key={`${index}-${note}`} className="note-item">
              {localize(note)}
            </span>
          ))}
        </div>
      </div>

      <div className="canvas-meta-row">
        <div className="canvas-legend" data-testid="canvas-legend">
          <span className="legend-title" data-testid="legend-title">{t('Legend', '图例')}</span>
          {legend.map((item) => (
            <span key={item.status} className="legend-chip" data-testid={`legend-item-${item.status}`}>
              <i className={`legend-dot state-${item.status}`} aria-hidden="true" />
              {item.label}
            </span>
          ))}
        </div>
        <div className="canvas-metrics" data-testid="canvas-metrics">
          {metrics.map((metric) => (
            <span key={localize(metric.label)} className="metric-chip">
              <b>{metric.value}</b>
              {localize(metric.label)}
            </span>
          ))}
        </div>
      </div>

      {data ? (
        <div className="canvas-input-echo" data-testid="canvas-input-echo">
          {t('Input: ', '当前输入: ')}{data.raw}
        </div>
      ) : null}
    </div>
  );
}
