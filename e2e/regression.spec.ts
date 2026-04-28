import { test, expect } from './fixtures';

test.describe('regression', () => {
  test(
    '工具栏按钮可点击且不抛错',
    { tag: '@regression' },
    async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.biglist-root')).toBeVisible({ timeout: 30_000 });
      await page.locator('.toolbar .btn').first().click();
      await page.locator('.toolbar .btn').nth(1).click();
    }
  );

  test(
    '列表行按钮可点击',
    { tag: '@regression' },
    async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.biglist-root .row').first()).toBeVisible({
        timeout: 30_000,
      });
      const firstRow = page.locator('.biglist-root .row').first();
      await firstRow.locator('button.mini').first().click();
      await firstRow.locator('button.mini').nth(1).click();
    }
  );

  test(
    '列表容器可滚动且首行数据稳定',
    { tag: '@regression' },
    async ({ page }) => {
      await page.goto('/');
      const scroller = page.locator('.biglist-root .scroller');
      await expect(scroller).toBeVisible({ timeout: 30_000 });
      const firstId = await page.locator('.row').first().getAttribute('data-id');
      await scroller.evaluate((el) => {
        el.scrollTop = 400;
      });
      await expect(page.locator('.row').first()).toHaveAttribute('data-id', firstId || '0');
    }
  );

  test(
    'Hero 图片在 mock 后存在且可见',
    { tag: '@regression' },
    async ({ page }) => {
      await page.goto('/');
      const hero = page.locator('.hero-img.lcp-candidate');
      await expect(hero).toBeVisible();
      const naturalWidth = await hero.evaluate((img: HTMLImageElement) => img.naturalWidth);
      expect(naturalWidth).toBeGreaterThanOrEqual(1);
    }
  );

  test(
    '列表条数展示与当前行数一致',
    { tag: '@regression' },
    async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('.biglist-root')).toBeVisible({ timeout: 30_000 });
      const toolbarText = await page.locator('.toolbar span').first().textContent();
      const rowCount = await page.locator('.biglist-root .row').count();
      expect(toolbarText).toContain(String(rowCount));
    }
  );
});
