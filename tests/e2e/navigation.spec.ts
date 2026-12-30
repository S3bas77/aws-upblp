import { expect, test } from '@playwright/test';

const POPUP_KEY = 'popup:amplify-your-ideas';

test.describe('popup', () => {
  test('given a first visit, when the popup is closed, then it stays closed', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2027-01-05T12:00:00Z'));
    await page.goto('/');
    const popup = page.getByRole('dialog', { name: 'Amplify Your Ideas' });
    await expect(popup).toBeVisible();
    await popup.getByRole('button', { name: 'Ahora no' }).click();
    await expect(popup).toBeHidden();
    await page.reload();
    await page.waitForTimeout(2500);
    await expect(popup).toBeHidden();
  });
});

test.beforeEach(async ({ page }, { titlePath }) => {
  if (titlePath.includes('popup')) return;
  await page.addInitScript((key) => localStorage.setItem(key, String(Date.now())), POPUP_KEY);
});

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
