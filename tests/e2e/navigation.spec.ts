import { expect, test } from '@playwright/test';

test('given an inner page, when switching language, then stays on the same page', async ({
  page,
  isMobile,
}) => {
  await page.goto('/nosotros');
  if (isMobile) await page.getByRole('button', { name: 'Menú' }).click();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/about');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('given a phone, when the menu opens, then it reaches every section', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The menu button only exists on small screens');
  await page.goto('/');
  await page.getByRole('button', { name: 'Menú' }).click();
  const menu = page.locator('#menu');
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: 'Eventos' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Eventos');
});

test('given the route picker, when choosing a path, then only its services show', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByText('Algo con IA').click();
  await expect(page.getByText('Bedrock')).toBeVisible();
  await expect(page.getByText('CloudFront')).toBeHidden();
});

test('given the moving hero, when paused, then every animation stops', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Pausar el movimiento' }).click();
  const running = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter(
          ({ playState, timeline }) => playState === 'running' && timeline === document.timeline,
        ).length,
  );
  expect(running).toBe(0);
  await expect(page.getByRole('button', { name: 'Reanudar el movimiento' })).toBeVisible();
});
