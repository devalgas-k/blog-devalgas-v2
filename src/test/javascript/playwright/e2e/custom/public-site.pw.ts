import { type Page, expect, test } from '@playwright/test';

// Public site (CTR 1, I.2). Runs against the application with its development data.

const decideCookies = async (page: Page) => {
  const reject = page.getByRole('button', { name: 'Tout refuser' });
  if (await reject.isVisible()) await reject.click();
};

test.describe('public site', () => {
  test.use({ locale: 'fr-FR' });

  test('home page shows the five sections and hides the back-office shell', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Devalgas' })).toBeVisible();
    for (const id of ['about', 'skills', 'services', 'projects', 'contact']) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
    await expect(page.locator('#app-header')).toBeHidden();
    await expect(page).toHaveTitle('Devalgas');
  });

  test('no raw translation key shows, even when the translations arrive late', async ({ page }) => {
    await page.route(/\/(i18n\/fr\/fr\.js|assets\/fr-[^/]*\.js)/, async route => {
      await new Promise(resolve => setTimeout(resolve, 1500));
      await route.continue();
    });
    for (const path of ['/', '/blog', '/mentions-legales']) {
      await page.goto(path);
      await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toContainText('Compétences');
      expect(await page.locator('body').innerText()).not.toMatch(/(custom|global|home)\.[a-zA-Z]+\.[a-zA-Z.]+/);
    }
  });

  test('cookie choice is remembered', async ({ page }) => {
    await page.goto('/');
    const banner = page.getByRole('region', { name: 'Cookies' });
    await expect(banner).toBeVisible();
    await banner.getByRole('button', { name: 'Tout refuser' }).click();
    await expect(banner).toBeHidden();
    await page.reload();
    await expect(page.getByRole('region', { name: 'Cookies' })).toBeHidden();
    await page.getByRole('button', { name: 'Gestion des cookies' }).click();
    await expect(page.getByRole('dialog')).toContainText('Préférences des cookies');
  });

  test('navigation anchors and the forfait tab', async ({ page }) => {
    await page.goto('/');
    await decideCookies(page);
    await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/#services$/);
    await page.getByRole('tab', { name: 'Au forfait' }).click();
    await expect(page.getByRole('tab', { name: 'Au forfait' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('Je livre votre projet');
    await page.getByRole('tab', { name: 'Au forfait' }).press('ArrowLeft');
    await expect(page.getByRole('tab', { name: 'En régie' })).toBeFocused();
  });

  test('contact form validates before sending', async ({ page }) => {
    await page.goto('/?subject=REGIE#contact');
    await decideCookies(page);
    await expect(page.getByLabel('Objet de la demande')).toHaveValue('REGIE');
    await page.getByRole('button', { name: 'Envoyer le message' }).click();
    await expect(page.getByText('Le formulaire contient des erreurs.')).toBeVisible();
    await expect(page.getByLabel('Nom')).toBeFocused();
  });

  test('blog keeps its state in the URL and an unknown page shows the 404', async ({ page }) => {
    await page.goto('/blog');
    await decideCookies(page);
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
    await page.getByLabel('Rechercher un article').fill('zzzz-introuvable');
    await expect(page).toHaveURL(/q=zzzz-introuvable/);
    await expect(page.getByText('Aucun article ne correspond à votre recherche.')).toBeVisible();
    await page.getByRole('button', { name: 'Effacer la recherche' }).first().click();
    await expect(page).toHaveURL(/\/blog$/);
    await page.goto('/blog/cet-article-n-existe-pas');
    await expect(page.getByRole('heading', { level: 1, name: 'Page introuvable' })).toBeVisible();
  });

  test('legal pages are reachable from the footer', async ({ page }) => {
    await page.goto('/');
    await decideCookies(page);
    await page.getByRole('contentinfo').getByRole('link', { name: 'Mentions légales' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeVisible();
    await expect(page).toHaveTitle('Mentions légales · Devalgas');
  });

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test('menu opens, closes with Escape and nothing overflows', async ({ page }) => {
      await page.goto('/');
      await decideCookies(page);
      const button = page.getByRole('button', { name: 'Menu' });
      await button.click();
      await expect(page.locator('#dv-menu')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#dv-menu')).toBeHidden();
      await expect(button).toBeFocused();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });

  test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('content is visible without scrolling animations and GSAP is not loaded', async ({ page }) => {
      const scripts: string[] = [];
      page.on('request', request => scripts.push(request.url()));
      await page.goto('/');
      await decideCookies(page);
      await page.locator('#skills').scrollIntoViewIfNeeded();
      await expect(page.locator('#skills [data-reveal="out"]')).toHaveCount(0);
      expect(scripts.some(url => /\/gsap-|ScrollTrigger/.test(url))).toBe(false);
    });
  });
});
