import { test, expect } from '@playwright/test';

test('motion settles and reduced-motion changes restore readable content', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  const heading = page.locator('.hero h1');
  await expect(heading).toHaveCSS('opacity', '1');
  await expect(heading).toHaveCSS('transform', 'none');

  const preview = page.locator('.hero-featured-project .project-preview-viewport');
  if (await page.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches)) {
    await page.locator('.hero-featured-project').hover();
    await expect.poll(() => preview.evaluate((viewport) => viewport.scrollTop)).toBeGreaterThan(15);
  }

  // Changing the preference while animations are active must revert inline styles.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => preview.evaluate((viewport) => viewport.scrollTop)).toBe(0);
  await expect(page.locator('.hero-work')).toHaveCSS('transform', 'none');
  await expect(heading).toHaveCSS('opacity', '1');
  await page.locator('.hero-actions .button').click();
  await expect(page.locator('main h1')).toHaveCSS('opacity', '1');
  await page.goBack();
  await expect(heading).toHaveCSS('transform', 'none');
  expect(errors).toEqual([]);
});
