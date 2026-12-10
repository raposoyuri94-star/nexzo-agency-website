import { test, expect } from '@playwright/test';

test('switches projects while keeping screenshot scrolling available', async ({ page }) => {
  await page.goto('./');
  const showcase = page.getByRole('region', { name: 'Projetos em destaque', exact: true });
  const track = showcase.locator('.project-showcase-track');
  await showcase.getByRole('button', { name: 'Hair Kulture', exact: true }).click();
  await expect(showcase.getByRole('button', { name: 'Hair Kulture', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect
    .poll(() => track.evaluate((element) => Math.abs(element.scrollLeft - element.clientWidth)))
    .toBeLessThan(2);
  const viewport = showcase
    .locator('.hero-showcase-project')
    .nth(1)
    .locator('.project-preview-viewport');
  expect(await viewport.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(
    true,
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await track.focus();
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBe(0);
  await expect(
    showcase.getByRole('button', { name: 'Morrow Coffee', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
});
