import { test as base } from '@playwright/test';

/** 1×1 PNG（base64），用于替换 Wikimedia / Picsum 远程图，降低 CI 抖动与时延 */
const stubImage = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route('**/upload.wikimedia.org/**', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'image/png',
        body: stubImage,
      });
    });
    await page.route(/https:\/\/picsum\.photos\/.*/, (route) => {
      route.fulfill({
        status: 200,
        contentType: 'image/png',
        body: stubImage,
      });
    });
    await use(page);
  },
});

export { expect } from '@playwright/test';
