import type { AlgorithmStep } from '../../types';
import { slotCenter, circlePorts } from '../animation/coordinates';

// 全部使用世界坐标；首槽中心 + pitch，镜头负责适配实际视口。
const ARRAY_ORIGIN = { x: 210, y: 300 };
const ARRAY_Y = ARRAY_ORIGIN.y;
const ARRAY_X = [0, 1, 2].map(index => slotCenter(ARRAY_ORIGIN, index, 160).x);
const ANS_POS = { x: 720, y: 300 };
const READ_POS = { x: 480, y: 210 };

function arrayNodes(currentIndex: number | null, visitedBefore: number): AlgorithmStep['frame']['nodes'] {
  return [0, 1, 2].map((index) => ({
    id: `a${index}`,
    label: String(index + 1),
    x: ARRAY_X[index],
    y: ARRAY_Y,
    badge: String(index),
    sublabel: `nums[${index}]`,
    status:
      index === currentIndex
        ? 'current'
        : index < visitedBefore
          ? 'visited'
          : 'idle'
  }));
}

function sumFrame(options: {
  currentIndex: number | null;
  visitedBefore: number;
  sum: number;
  arrowText?: string;
  ansStatus?: 'current' | 'visited' | 'done';
  ansLabel?: string;
  notes: string[];
  metrics: { label: string; value: string | number }[];
}): AlgorithmStep['frame'] {
  const nodes: AlgorithmStep['frame']['nodes'] = arrayNodes(options.currentIndex, options.visitedBefore);
  const ansNode: AlgorithmStep['frame']['nodes'][number] = {
    id: 'ans',
    label: options.ansLabel ?? String(options.sum),
    x: ANS_POS.x,
    y: ANS_POS.y,
    badge: 'sum',
    sublabel: '当前累计和',
    radius: 28,
    status: options.ansStatus ?? 'visited'
  };
  const current =
    options.currentIndex === null ? undefined : nodes.find((node) => node.id === `a${options.currentIndex}`);

  return {
    nodes: [...nodes, ansNode],
    edges: [],
    arrows:
      options.arrowText && current
        ? [
            {
              id: `flow-a${options.currentIndex}`,
              ...circlePorts({ ...current, radius: 24 }, { ...ANS_POS, radius: 28 })!,
              text: options.arrowText,
              kind: 'transfer',
              curve: 24,
              labelOffset: { x: 0, y: -12 }
            }
          ]
        : [],
    labels: [
      {
        id: 'ans-caption',
        targetId: 'ans',
        text: '累加器',
        detail: '保存当前累计和',
        position: 'top',
        variant: 'callout',
        tone: 'accent'
      }
    ],
    notes: options.notes,
    metrics: options.metrics
  };
}

/** 教学基线：读取不提前写回，每次累加、索引移动都有独立快照。 */
export function buildSampleSteps(): AlgorithmStep[] {
  const steps: AlgorithmStep[] = [];
  function append(
    operation: AlgorithmStep['operation'], title: string, narration: string,
    variables: Record<string, unknown>, frame: AlgorithmStep['frame'], anchor: string
  ) {
    steps.push({
      id: steps.length, operation, title, description: narration, narration,
      binding: { anchorIds: [anchor], variables: { ...variables } }, frame
    });
  }
  function frame(index: number | null, processed: number, sum: number, arrowText?: string) {
    return sumFrame({
      currentIndex: index, visitedBefore: processed, sum, arrowText,
      notes: ['左侧是数组值及下标，右侧是累加器；箭头表示本步数据流'],
      metrics: [
        { label: '已累加', value: processed },
        { label: '累计', value: sum },
        { label: '总数', value: 3 }
      ]
    });
  }

  const initial = frame(null, 0, 0);
  initial.nodes.find((node) => node.id === 'ans')!.status = 'current';
  append('init', '初始化累加器', '将 ans 置为 0，表示尚未累加任何元素。数组下标从 0 开始。',
    { ans: 0, i: 0 }, initial, 'init');
  function addEndMarker(snapshot: AlgorithmStep['frame']) {
    snapshot.nodes.push({ id: 'scan-end', label: '结束', x: ARRAY_X[2] + 100, y: ARRAY_Y + 80,
      radius: 28, status: 'visited', sublabel: 'i=3，超出有效下标' });
  }
  function boundaryFrame(i: number, sum: number) {
    const snapshot = frame(i < 3 ? i : null, i, sum);
    if (i >= 3) addEndMarker(snapshot);
    snapshot.labels.push({
      id: 'boundary-check', targetId: i < 3 ? `a${i}` : 'scan-end',
      text: `i=${i} < 3：${i < 3 ? 'true' : 'false'}`,
      detail: i < 3 ? '可读取当前项，尚未累加' : '没有下一项，结束循环',
      position: 'bottom', variant: 'callout'
    });
    return snapshot;
  }
  let sum = 0;
  for (let i = 0; i < 3; i += 1) {
    const x = i + 1;
    append('compare', '检查扫描边界', `检查 i=${i} < 3 为 true，数组中还有未处理的元素。`,
      { ans: sum, i }, boundaryFrame(i, sum), 'loop');
    const readFrame = frame(i, i, sum);
    readFrame.nodes.push({
      id: 'x', label: String(x), ...READ_POS,
      badge: 'x', sublabel: '本步读取的值', status: 'visited'
    });
    readFrame.arrows.push({
      id: 'read-value', ...circlePorts({ x: ARRAY_X[i], y: ARRAY_Y, radius: 24 }, { ...READ_POS, radius: 24 })!, kind: 'flow', text: `读取 nums[${i}]=${x}`, curve: 24
    });
    append('read', `读取下标 ${i}`, `读取 nums[${i}]=${x} 到 x；ans 仍为 ${sum}，本步不做累加。`,
      { ans: sum, i, x }, readFrame, 'read');
    const previous = sum;
    sum += x;
    append('update', '写回累加结果', `将当前值 ${x} 加入 ans：${previous} + ${x} = ${sum}，ans: ${previous} → ${sum}。`,
      { ans: sum, i, x }, frame(i, i + 1, sum, `累加 ${x}，ans: ${previous} → ${sum}`), 'update');
    const moveFrame = frame(null, i + 1, sum);
    if (i === 2) addEndMarker(moveFrame);
    moveFrame.labels.push({
      id: 'index-pointer', targetId: i < 2 ? `a${i + 1}` : 'scan-end',
      text: `i: ${i} → ${i + 1}`,
      detail: i < 2 ? '移到下一项，尚未读取' : '已到数组末尾之外，下一步检查边界',
      position: 'bottom', variant: 'pointer'
    });
    append('move', '移动扫描索引', `下标 i: ${i} → ${i + 1}，当前项已累加；下一步先检查是否越界。`,
      { ans: sum, i: i + 1 }, moveFrame, 'loop');
  }
  append('compare', '确认扫描结束', '检查 i=3 < 3 为 false，所有元素均已累加，不再读取数组。',
    { ans: sum, i: 3 }, boundaryFrame(3, sum), 'loop');
  const result = frame(null, 3, sum);
  const ans = result.nodes.find((node) => node.id === 'ans')!;
  ans.status = 'done';
  result.labels[0].detail = '最终返回值：数组元素总和';
  append('return', '返回数组元素总和', `返回 ans=${sum}，这是所有数组元素的总和，不是下标或元素个数。`,
    { ans: sum, i: 3 }, result, 'return');
  return steps;
}
