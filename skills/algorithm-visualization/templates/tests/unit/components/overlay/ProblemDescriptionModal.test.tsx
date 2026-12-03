import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ProblemDescriptionModal } from '../../../../components/overlay/ProblemDescriptionModal';
import type { ProblemConfig } from '../../../../types';

const config: ProblemConfig = {
  number: 1,
  title: '两数之和',
  titleEn: 'Two Sum',
  slug: 'two-sum',
  leetcodeUrl: 'https://leetcode.cn/problems/two-sum/',
  hot100Url: 'https://fuck-algorithm.github.io/leetcode-hot-100/',
  githubRepoUrl: 'https://github.com/example/demo',
  problemDescription: '给定一个整数数组与目标值，返回和为目标值的两个下标。\n\n示例 1：\n输入：[2,7,11,15]\n输出：[0,1]',
  constraints: ['2 <= nums.length <= 10^4']
};

describe('ProblemDescriptionModal', () => {
  it('renders nothing when closed', () => {
    render(<ProblemDescriptionModal open={false} config={config} onClose={() => undefined} />);
    expect(screen.queryByTestId('problem-desc-modal')).toBeNull();
  });

  it('renders the full problem statement and constraints', () => {
    render(<ProblemDescriptionModal open config={config} onClose={() => undefined} />);

    expect(screen.getByTestId('problem-desc-text').textContent).toContain('示例');
    const items = screen.getByTestId('problem-desc-constraints').querySelectorAll('li');
    expect(items).toHaveLength(1);
    expect(items[0]?.textContent).toContain('nums.length');
  });

  it('closes via the close button and the mask', () => {
    const onClose = vi.fn();
    render(<ProblemDescriptionModal open config={config} onClose={onClose} />);

    fireEvent.click(screen.getByTestId('problem-desc-close'));
    fireEvent.click(screen.getByTestId('problem-desc-mask'));

    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
