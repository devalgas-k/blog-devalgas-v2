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

const technologyPageUrl = '/technology';
const technologySample = { name: 'dessous', category: 'DATABASE', active: true };

const technologyApiUrl = '/api/technologies';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === technologyApiUrl && response.request().method() === 'GET');

test.describe('Technology e2e test', () => {
  let technology;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (technology) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/technologies/${technology.id}`,
      });
      technology = undefined;
    }
  });

  test('Technologies menu should load Technologies page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('technology');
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
    await expect(jhi.entity.getEntityHeading('Technology')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);
  });

  test.describe('Technology page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(technologyPageUrl);
      await expect(jhi.entity.getEntityHeading('Technology')).not.toContainText('blogDevalgasApp.technology.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(technologyPageUrl);
        await response;
      });

      test('should load create Technology page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${technologyPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('Technology')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        technology = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/technologies',
            body: technologySample,
          })
        ).json();

        await page.route(
          url => url.pathname === technologyApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [technology],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(technologyPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details Technology page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('technology')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);
      });

      test('edit button click should load edit Technology page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Technology')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);
      });

      test('edit button click should load edit Technology page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Technology')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);
      });

      test('last delete button click should delete instance of Technology', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${technologyApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('technology')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);

        technology = undefined;
      });
    });
  });

  test.describe('new Technology page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(technologyPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('Technology')).toBeVisible();
    });

    test('should create an instance of Technology', async ({ page }) => {
      await page.locator(`[data-cy="name"]`).fill('pin-pon quoique rechercher');
      await expect(page.locator(`[data-cy="name"]`)).toHaveValue('pin-pon quoique rechercher');

      await page.locator(`[data-cy="category"]`).selectOption('FRONTEND');

      await page.locator(`[data-cy="logoPath"]`).fill('tant bè adepte');
      await expect(page.locator(`[data-cy="logoPath"]`)).toHaveValue('tant bè adepte');

      await page.locator(`[data-cy="websiteUrl"]`).fill('https://5I<@|');
      await expect(page.locator(`[data-cy="websiteUrl"]`)).toHaveValue('https://5I<@|');

      await page.locator(`[data-cy="displayOrder"]`).fill('10220');
      await expect(page.locator(`[data-cy="displayOrder"]`)).toHaveValue('10220');

      await expect(page.locator(`[data-cy="active"]`)).not.toBeChecked();
      await page.locator(`[data-cy="active"]`).click();
      await expect(page.locator(`[data-cy="active"]`)).toBeChecked();

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === technologyApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      technology = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === technologyPageUrl);
    });
  });
});
