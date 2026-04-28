import { test, expect } from './fixtures';

test.describe('smoke', () => {
  test(
    '应用挂载并展示标题',
    { tag: '@smoke' },
    async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.hero-text h1')).toContainText('性能反例实验室');
    }
  );

  test(
    '列表面板在准备完成后出现',
    { tag: '@smoke' },
    async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.biglist-root')).toBeVisible({ timeout: 30_000 });
      await expect(page.locator('.toolbar')).toContainText('条');
    }
  );

  test(
    '元信息 meta 行符合日期时间格式',
    { tag: '@smoke' },
    async ({ page }) => {
      await page.goto('/');
      const meta = page.locator('.meta');
      await expect(meta).toBeVisible();
      await expect(meta).toHaveText(/\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}/);
    }
  );
});
