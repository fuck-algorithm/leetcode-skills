import type { CodeArtifact, Language } from '../../types';

export function buildSampleCodes(): Record<Language, CodeArtifact> {
  return {
    java: {
      language: 'java',
      code: `class Solution {
    public int solve(int[] nums) {
        int ans = 0;
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            ans += x;
        }
        return ans;
    }
}`,
      anchorLineMap: { init: [3], loop: [4], read: [5], update: [6], return: [8] }
    },
    python: {
      language: 'python',
      code: `class Solution:
    def solve(self, nums):
        ans = 0
        i = 0
        while i < len(nums):
            x = nums[i]
            ans += x
            i += 1
        return ans`,
      anchorLineMap: { init: [3, 4], loop: [5, 8], read: [6], update: [7], return: [9] }
    },
    go: {
      language: 'go',
      code: `func solve(nums []int) int {
    ans := 0
    for i := 0; i < len(nums); i++ {
        x := nums[i]
        ans += x
    }
    return ans
}`,
      anchorLineMap: { init: [2], loop: [3], read: [4], update: [5], return: [7] }
    },
    javascript: {
      language: 'javascript',
      code: `function solve(nums) {
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    ans += x;
  }
  return ans;
}`,
      anchorLineMap: { init: [2], loop: [3], read: [4], update: [5], return: [7] }
    }
  };
}
