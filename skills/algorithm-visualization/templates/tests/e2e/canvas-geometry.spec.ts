import { expect, test } from '@playwright/test';

test('几何：两档默认面积、完整内容边界和屏幕字号', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  for (const size of [{ width: 1366, height: 768 }, { width: 1920, height: 1080 }]) {
    await page.setViewportSize(size);
    await page.getByTestId('reset-playback-btn').click();
    await page.waitForTimeout(150);
    const meta = await page.getByTestId('timeline-meta').innerText();
    const total = Number(meta.split('/')[1].trim());
    for (let index = 0; index < total; index += 1) {
      if (index > 0) await page.getByTestId('next-step-btn').click();
      const geometry = await page.evaluate(() => {
        const svg = document.querySelector<SVGSVGElement>('[data-testid="canvas-svg"]')!;
        const scene = document.querySelector<SVGGElement>('.scene-camera')!;
        const viewport = svg.getBoundingClientRect(), content = scene.getBoundingClientRect();
        const fonts = [...scene.querySelectorAll<SVGTextElement>('.node-label, .arrow-label')]
          .filter(node => node.textContent?.trim())
          .map(node => {
            const matrix = node.getScreenCTM()!;
            return parseFloat(getComputedStyle(node).fontSize) * Math.hypot(matrix.a, matrix.b);
          });
        return { area: viewport.width * viewport.height / (innerWidth * innerHeight),
          left: content.left - viewport.left, right: viewport.right - content.right,
          top: content.top - viewport.top, bottom: viewport.bottom - content.bottom,
          fonts, viewport: { width: viewport.width, height: viewport.height } };
      });
      if (index === 0) console.log(`Canvas geometry ${size.width}x${size.height}: ${JSON.stringify(geometry)}`);
      expect(geometry.area).toBeGreaterThanOrEqual(0.8);
      expect(Math.min(geometry.left, geometry.right, geometry.top, geometry.bottom), `step ${index}`).toBeGreaterThanOrEqual(4);
      // Stable camera reserves the union of ALL frames. A sparse frame need not touch every margin.
      expect((geometry.viewport.width - geometry.left - geometry.right) / geometry.viewport.width).toBeGreaterThanOrEqual(0.6);
      expect(Math.min(...geometry.fonts), `step ${index}`).toBeGreaterThanOrEqual(12);
    }
  }
});

test('几何：镜头稳定、用户缩放保留、DOM矩阵逆变换可逆', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  const scene = page.getByTestId('scene-camera');
  const before = await scene.getAttribute('transform');
  await page.getByTestId('next-step-btn').click();
  await expect(scene).toHaveAttribute('transform', before!);
  const svg = page.getByTestId('canvas-svg');
  await svg.hover();
  await page.mouse.wheel(0, -250);
  await page.waitForTimeout(250);
  const zoom = page.locator('[data-testid="canvas-svg"] > g');
  const zoomBefore = await zoom.getAttribute('transform');
  await page.getByTestId('next-step-btn').click();
  await expect(zoom).toHaveAttribute('transform', zoomBefore!);
  const error = await scene.evaluate(node => {
    const matrix = (node as SVGGElement).getScreenCTM()!;
    const world = new DOMPoint(-32.75, 180.25);
    const client = world.matrixTransform(matrix);
    const restored = client.matrixTransform(matrix.inverse());
    return Math.hypot(restored.x - world.x, restored.y - world.y);
  });
  expect(error).toBeLessThan(0.01);
});

test('几何：抽屉关闭恢复绘图区且不改变步骤', async ({ page }) => {
  await page.goto('');
  await page.getByTestId('next-step-btn').click();
  const step = await page.getByTestId('timeline-meta').innerText();
  const before = await page.getByTestId('canvas-svg').boundingBox();
  await page.getByTestId('code-toggle').click();
  await expect(page.getByTestId('code-panel')).toBeVisible();
  await page.getByTestId('code-close').click();
  await expect(page.getByTestId('code-panel')).toHaveCount(0);
  await expect(page.getByTestId('timeline-meta')).toHaveText(step);
  expect(await page.getByTestId('canvas-svg').boundingBox()).toEqual(before);
  await page.getByTestId('input-toggle').click();
  await expect(page.getByTestId('data-input-bar')).toBeVisible();
  await page.getByTestId('input-toggle').click();
  await expect(page.getByTestId('data-input-bar')).not.toBeVisible();
  await expect(page.getByTestId('timeline-meta')).toHaveText(step);
});
