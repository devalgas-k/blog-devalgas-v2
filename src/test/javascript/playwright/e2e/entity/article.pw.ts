import {
  entityConfirmDeleteButtonSelector,
  entityCreateButtonSelector,
  entityCreateCancelButtonSelector,
  entityCreateSaveButtonSelector,
  entityDeleteButtonSelector,
  entityDetailsBackButtonSelector,
  entityDetailsButtonSelector,
  entityEditButtonSelector,
  entityTableSelector,
} from '../../support/entity';
import { expect, test } from '../../support/fixtures';

const articlePageUrl = '/article';
const articleSample = {
  title: 'derrière séculaire personnel',
  slug: 'f68jfr-e-ghtexk-iqo-5u0gk',
  excerpt: 'téméraire choir tant que',
  contentMd: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
  contentHtml: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
  renderVersion: 16281,
  status: 'PUBLISHED',
  updatedAt: '2026-12-11T01:24:48.076Z',
};

const articleApiUrl = '/api/articles';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === articleApiUrl && response.request().method() === 'GET');

test.describe('Article e2e test', () => {
  let article;
  let category;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.beforeEach(async ({ jhi }) => {
    // create an instance at the required relationship entity:
    category = await (
      await jhi.authenticatedRequest({
        method: 'POST',
        url: '/api/categories',
        body: { name: 'en dépit de de rectangulaire', slug: 's-pbp-52icm4-zg7zch-y5uhc-kfa4a', description: 'snif' },
      })
    ).json();
  });

  test.beforeEach(async ({ page }) => {
    // Simulate relationships api for better performance and reproducibility.
    // A url predicate rather than a glob: a glob's wildcards would close the "Disabled due to
    // incompatibility" block comment that wraps this section when the create test is skipped.
    await page.route(
      url => url.pathname === '/api/categories',
      route => route.fulfill({ status: 200, json: [category].filter(Boolean) }),
    );
    // A url predicate rather than a glob: a glob's wildcards would close the "Disabled due to
    // incompatibility" block comment that wraps this section when the create test is skipped.
    await page.route(
      url => url.pathname === '/api/tags',
      route => route.fulfill({ status: 200, json: [].filter(Boolean) }),
    );
  });

  test.afterEach(async ({ jhi }) => {
    if (article) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/articles/${article.id}`,
      });
      article = undefined;
    }
  });

  test.afterEach(async ({ jhi }) => {
    if (category) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/categories/${category.id}`,
      });
      category = undefined;
    }
  });

  test('Articles menu should load Articles page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('article');
    // Chrome drops the response body once the page navigates, unlike the cypress proxy, so the table
    // assertion is only made when the payload is still readable.
    const body = (await (await response).json().catch(() => undefined)) as unknown[] | undefined;
    if (Array.isArray(body)) {
      if (body.length === 0) {
        await expect(page.locator(entityTableSelector)).toHaveCount(0);
      } else {
        // The clients render one entityTable element per row, so match the first one.
        await expect(page.locator(entityTableSelector).first()).toBeVisible();
      }
    }
    await expect(jhi.entity.getEntityHeading('Article')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === articlePageUrl);
  });

  test.describe('Article page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(articlePageUrl);
      await expect(jhi.entity.getEntityHeading('Article')).not.toContainText('blogDevalgasApp.article.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(articlePageUrl);
        await response;
      });

      test('should load create Article page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${articlePageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('Article')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === articlePageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        article = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/articles',
            body: {
              ...articleSample,
              category,
            },
          })
        ).json();

        await page.route(
          url => url.pathname === articleApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [article],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(articlePageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details Article page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('article')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === articlePageUrl);
      });

      test('edit button click should load edit Article page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Article')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === articlePageUrl);
      });

      test('edit button click should load edit Article page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Article')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === articlePageUrl);
      });

      test('last delete button click should delete instance of Article', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${articleApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('article')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === articlePageUrl);

        article = undefined;
      });
    });
  });

  test.describe('new Article page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(articlePageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('Article')).toBeVisible();
    });

    test('should create an instance of Article', async ({ page }) => {
      await page.locator(`[data-cy="title"]`).fill('meuh en faveur de enregistrer');
      await expect(page.locator(`[data-cy="title"]`)).toHaveValue('meuh en faveur de enregistrer');

      await page.locator(`[data-cy="slug"]`).fill('h-u');
      await expect(page.locator(`[data-cy="slug"]`)).toHaveValue('h-u');

      await page.locator(`[data-cy="excerpt"]`).fill('parce que au point que');
      await expect(page.locator(`[data-cy="excerpt"]`)).toHaveValue('parce que au point que');

      await page.locator(`[data-cy="contentMd"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="contentMd"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="contentHtml"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="contentHtml"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="renderVersion"]`).fill('20655');
      await expect(page.locator(`[data-cy="renderVersion"]`)).toHaveValue('20655');

      await page.locator(`[data-cy="coverPath"]`).fill('grandir rapide émérite');
      await expect(page.locator(`[data-cy="coverPath"]`)).toHaveValue('grandir rapide émérite');

      await page.locator(`[data-cy="status"]`).selectOption('ARCHIVED');

      await page.locator(`[data-cy="publishedAt"]`).fill('2026-12-10T18:37');
      await page.locator(`[data-cy="publishedAt"]`).blur();
      await expect(page.locator(`[data-cy="publishedAt"]`)).toHaveValue('2026-12-10T18:37');

      await page.locator(`[data-cy="updatedAt"]`).fill('2026-12-11T02:23');
      await page.locator(`[data-cy="updatedAt"]`).blur();
      await expect(page.locator(`[data-cy="updatedAt"]`)).toHaveValue('2026-12-11T02:23');

      await page.locator(`[data-cy="readingTime"]`).fill('25850');
      await expect(page.locator(`[data-cy="readingTime"]`)).toHaveValue('25850');

      await page.locator(`[data-cy="seoTitle"]`).fill('sans rapide');
      await expect(page.locator(`[data-cy="seoTitle"]`)).toHaveValue('sans rapide');

      await page.locator(`[data-cy="seoDescription"]`).fill('à côté de');
      await expect(page.locator(`[data-cy="seoDescription"]`)).toHaveValue('à côté de');

      await page.locator(`[data-cy="category"]`).selectOption({ index: 1 });

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === articleApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      article = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === articlePageUrl);
    });
  });
});
