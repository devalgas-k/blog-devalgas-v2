import {
  errorLoginSelector,
  forgetYourPasswordSelector,
  navbarSelector,
  passwordLoginSelector,
  submitLoginSelector,
  titleLoginSelector,
  usernameLoginSelector,
} from '../../support/commands';
import { expect, test } from '../../support/fixtures';

// Back-office access from the public site. The generated navbar is shown on public pages only to a signed-in user,
// so the sign-in starts from the footer link instead of the navbar (decision of 11/12/2026).

const openLoginFromFooter = async (page: import('@playwright/test').Page) => {
  await page.goto('/');
  const reject = page.getByRole('button', { name: 'Tout refuser' });
  if (await reject.isVisible()) await reject.click();
  await page.getByRole('contentinfo').getByRole('button', { name: 'Espace d’administration' }).click();
  await expect(page.locator(titleLoginSelector)).toBeVisible();
  await expect(page.locator(usernameLoginSelector)).toBeFocused();
};

test.describe('back-office access from the public site', () => {
  test.use({ locale: 'fr-FR' });

  test('a visitor does not see the generated navbar', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#app-header')).toBeHidden();
  });

  test('a stale token does not open the sign-in, the header button does', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('jhi-authenticationToken', 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhZG1pbiJ9.stale'));
    // The stale token is rejected with a 401: wait for that answer, the one that used to open the sign-in.
    const rejected = page.waitForResponse(response => response.status() === 401);
    await page.goto('/');
    await rejected;
    await expect(page.getByRole('heading', { level: 1, name: 'Devalgas' })).toBeVisible();
    await expect(page.locator(titleLoginSelector)).toBeHidden();
    await expect(page.locator('#app-header')).toBeHidden();

    const header = page.getByRole('banner');
    await expect(header.getByRole('button', { name: 'Se connecter' })).toBeVisible();
    await header.getByRole('button', { name: 'Se connecter' }).click();
    await expect(page.locator(titleLoginSelector)).toBeVisible();
  });

  test('a wrong password keeps the sign-in open', async ({ page, jhi }) => {
    await openLoginFromFooter(page);
    await page.locator(usernameLoginSelector).fill(jhi.credentials().username);
    await page.locator(passwordLoginSelector).fill('bad-password');
    await page.locator(submitLoginSelector).click();
    await expect(page.locator(errorLoginSelector)).toBeVisible();
  });

  test('signing in shows the navbar above the public header, signing out hides it', async ({ page, jhi }) => {
    const { username, password } = jhi.credentials();
    await openLoginFromFooter(page);
    await page.locator(usernameLoginSelector).fill(username);
    await page.locator(passwordLoginSelector).fill(password);
    await page.locator(submitLoginSelector).click();

    const navbar = page.locator(navbarSelector);
    await expect(navbar).toBeVisible();
    const header = page.locator('.dv-header');
    await expect(header).toBeVisible();
    const navBox = (await page.locator('#app-header').boundingBox())!;
    const headerBox = (await header.boundingBox())!;
    expect(headerBox.y).toBeGreaterThanOrEqual(navBox.y + navBox.height - 1);

    await jhi.navbar.clickOnLogoutItem();
    await expect(page.locator('#app-header')).toBeHidden();
    await expect(page.getByRole('banner').getByRole('button', { name: 'Se connecter' })).toBeVisible();
    await expect(page.getByRole('contentinfo').getByRole('button', { name: 'Espace d’administration' })).toBeVisible();
  });

  test('the forgotten password link is reachable from the sign-in', async ({ page }) => {
    await openLoginFromFooter(page);
    await page.locator(forgetYourPasswordSelector).click();
    await expect(page).toHaveURL(/\/account\/reset\/request$/);
  });
});
