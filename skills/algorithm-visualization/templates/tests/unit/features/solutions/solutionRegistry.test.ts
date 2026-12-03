import { describe, it, expect } from 'vitest';
import { createSolutionRegistry } from '../../../../features/solutions/solutionRegistry';

describe('createSolutionRegistry', () => {
  it('should return at least one solution', () => {
    const registry = createSolutionRegistry();
    expect(registry.length).toBeGreaterThan(0);
  });

  it('should have valid AlgorithmStep shapes', () => {
    const registry = createSolutionRegistry();
    const sol = registry[0];
    expect(sol.steps.length).toBeGreaterThan(0);

    for (const step of sol.steps) {
      expect(step.id).toBeDefined();
      expect(step.title).toBeDefined();
      expect(step.operation).toBeDefined();
      expect(step.binding.anchorIds).toBeDefined();
      expect(Array.isArray(step.frame.nodes)).toBe(true);
    }
  });

  it('should use unique stable node ids and valid references in every frame', () => {
    const registry = createSolutionRegistry();
    for (const sol of registry) for (const step of sol.steps) {
      const ids = step.frame.nodes.map((node) => node.id);
      expect(new Set(ids).size).toBe(ids.length);

      const idSet = new Set(ids);
      for (const edge of step.frame.edges) {
        expect(idSet.has(edge.from)).toBe(true);
        expect(idSet.has(edge.to)).toBe(true);
      }
      for (const label of step.frame.labels) {
        expect(idSet.has(label.targetId)).toBe(true);
      }
      for (const arrow of step.frame.arrows) {
        expect(arrow.id.length).toBeGreaterThan(0);
        expect(Boolean(typeof arrow.text === 'string' ? arrow.text.trim() : arrow.text?.en.trim()) || arrow.kind === 'pointer').toBe(true);
      }

      const focused = step.frame.nodes.filter(
        (node) => node.status === 'current' || (!node.status && node.kind === 'highlight')
      );
      expect(focused.length).toBeLessThanOrEqual(1);
    }
  });

  it('should keep node ids stable across animation steps', () => {
    const registry = createSolutionRegistry();
    const sol = registry[0];
    const first = new Set(sol.steps[0].frame.nodes.map((node) => node.id));
    const reused = sol.steps[1].frame.nodes.filter((node) => first.has(node.id));

    expect(reused.length).toBeGreaterThan(0);
  });

  it('should separate reading from writing the accumulator in the teaching sample', () => {
    const steps = createSolutionRegistry()[0].steps;
    const reads = steps.filter((step) => step.operation === 'read');
    const updates = steps.filter((step) => step.operation === 'update');
    expect(reads).toHaveLength(3);
    expect(updates).toHaveLength(3);

    for (const read of reads) {
      const index = steps.indexOf(read);
      expect(read.binding.variables.ans).toBe(steps[index - 1].binding.variables.ans);
      const update = steps[index + 1];
      expect(update.operation).toBe('update');
      expect(update.binding.variables.ans).toBe(
        Number(read.binding.variables.ans) + Number(read.binding.variables.x)
      );
      expect(update.frame.arrows.some((arrow) => arrow.kind === 'transfer' && arrow.text)).toBe(true);
      expect(update.narration).toContain('→');
    }
  });

  it('should bind each step to real code anchors and keep snapshots independent', () => {
    for (const solution of createSolutionRegistry()) {
      for (const [index, step] of solution.steps.entries()) {
        expect(step.narration?.trim()).toBeTruthy();
        expect(step.binding.anchorIds.length).toBeGreaterThan(0);
        if (index > 0) {
          expect(step.narration).not.toBe(solution.steps[index - 1].narration);
          expect(step.frame.nodes[0]).not.toBe(solution.steps[index - 1].frame.nodes[0]);
        }
        for (const code of Object.values(solution.codes)) {
          for (const anchor of step.binding.anchorIds) {
            expect(code.anchorLineMap[anchor]?.length).toBeGreaterThan(0);
            for (const line of code.anchorLineMap[anchor]) {
              expect(line).toBeGreaterThan(0);
              expect(line).toBeLessThanOrEqual(code.code.split('\n').length);
            }
          }
        }
      }
    }
  });

  it('should contain all four language code artifacts', () => {
    const registry = createSolutionRegistry();
    const sol = registry[0];
    expect(sol.codes.java).toBeDefined();
    expect(sol.codes.python).toBeDefined();
    expect(sol.codes.go).toBeDefined();
    expect(sol.codes.javascript).toBeDefined();
  });

  it('should reject invalid JSON array input', () => {
    const registry = createSolutionRegistry();
    const result = registry[0].validateInput('not-json');
    expect(result.valid).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should accept valid JSON array input', () => {
    const registry = createSolutionRegistry();
    const result = registry[0].validateInput('[1,2,3]');
    expect(result.valid).toBe(true);
    expect(result.parsed).toEqual([1, 2, 3]);
  });

  it('should reject non-array JSON input', () => {
    const registry = createSolutionRegistry();
    const result = registry[0].validateInput('{"a":1}');
    expect(result.valid).toBe(false);
  });

  it('should generate random input as valid JSON array', () => {
    const registry = createSolutionRegistry();
    const raw = registry[0].generateRandom();
    const parsed = JSON.parse(raw);
    expect(Array.isArray(parsed)).toBe(true);
  });
});


it('provides English teaching text without changing snapshot identity', () => {
  for (const step of createSolutionRegistry()[0].steps) {
    expect(step.titleEn).toBeTruthy();
    expect(step.narrationEn).toBeTruthy();
    expect(step.titleEn).not.toMatch(/[\u4e00-\u9fff]/);
    expect(step.narrationEn).not.toMatch(/[\u4e00-\u9fff]/);
    expect(step.frame.notesEn?.length).toBeGreaterThan(0);
  }
});
