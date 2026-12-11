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

const tagPageUrl = '/tag';
const tagSample = { name: 'charitable de peur de séculaire', slug: 'ey-c-a4-40a-p392cf' };

const tagApiUrl = '/api/tags';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === tagApiUrl && response.request().method() === 'GET');

test.describe('Tag e2e test', () => {
  let tag;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (tag) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/tags/${tag.id}`,
      });
      tag = undefined;
    }
  });

  test('Tags menu should load Tags page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('tag');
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
    await expect(jhi.entity.getEntityHeading('Tag')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === tagPageUrl);
  });

  test.describe('Tag page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(tagPageUrl);
      await expect(jhi.entity.getEntityHeading('Tag')).not.toContainText('blogDevalgasApp.tag.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(tagPageUrl);
        await response;
      });

      test('should load create Tag page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${tagPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('Tag')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === tagPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        tag = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/tags',
            body: tagSample,
          })
        ).json();

        await page.route(
          url => url.pathname === tagApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [tag],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(tagPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details Tag page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('tag')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === tagPageUrl);
      });

      test('edit button click should load edit Tag page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Tag')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === tagPageUrl);
      });

      test('edit button click should load edit Tag page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Tag')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === tagPageUrl);
      });

      test('last delete button click should delete instance of Tag', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${tagApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('tag')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === tagPageUrl);

        tag = undefined;
      });
    });
  });

  test.describe('new Tag page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(tagPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('Tag')).toBeVisible();
    });

    test('should create an instance of Tag', async ({ page }) => {
      await page.locator(`[data-cy="name"]`).fill('de');
      await expect(page.locator(`[data-cy="name"]`)).toHaveValue('de');

      await page.locator(`[data-cy="slug"]`).fill('hzqak-8bk-j4-rcc5au-yh');
      await expect(page.locator(`[data-cy="slug"]`)).toHaveValue('hzqak-8bk-j4-rcc5au-yh');

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === tagApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      tag = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === tagPageUrl);
    });
  });
});
