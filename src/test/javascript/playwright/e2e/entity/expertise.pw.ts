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

const expertisePageUrl = '/expertise';
const expertiseSample = {
  title: 'à partir de',
  slug: 'n5h1-71zk-h7ob-l',
  description: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
  active: true,
};

const expertiseApiUrl = '/api/expertise';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === expertiseApiUrl && response.request().method() === 'GET');

test.describe('Expertise e2e test', () => {
  let expertise;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (expertise) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/expertise/${expertise.id}`,
      });
      expertise = undefined;
    }
  });

  test('Expertises menu should load Expertises page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('expertise');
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
    await expect(jhi.entity.getEntityHeading('Expertise')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);
  });

  test.describe('Expertise page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(expertisePageUrl);
      await expect(jhi.entity.getEntityHeading('Expertise')).not.toContainText('blogDevalgasApp.expertise.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(expertisePageUrl);
        await response;
      });

      test('should load create Expertise page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${expertisePageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('Expertise')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        expertise = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/expertise',
            body: expertiseSample,
          })
        ).json();

        await page.route(
          url => url.pathname === expertiseApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [expertise],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(expertisePageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details Expertise page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('expertise')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);
      });

      test('edit button click should load edit Expertise page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Expertise')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);
      });

      test('edit button click should load edit Expertise page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Expertise')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);
      });

      test('last delete button click should delete instance of Expertise', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${expertiseApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('expertise')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);

        expertise = undefined;
      });
    });
  });

  test.describe('new Expertise page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(expertisePageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('Expertise')).toBeVisible();
    });

    test('should create an instance of Expertise', async ({ page }) => {
      await page.locator(`[data-cy="title"]`).fill('super gens');
      await expect(page.locator(`[data-cy="title"]`)).toHaveValue('super gens');

      await page.locator(`[data-cy="slug"]`).fill('08d70-q-tt-c0fve-7km0');
      await expect(page.locator(`[data-cy="slug"]`)).toHaveValue('08d70-q-tt-c0fve-7km0');

      await page.locator(`[data-cy="description"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="description"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="icon"]`).fill("d'après");
      await expect(page.locator(`[data-cy="icon"]`)).toHaveValue("d'après");

      await page.locator(`[data-cy="displayOrder"]`).fill('21287');
      await expect(page.locator(`[data-cy="displayOrder"]`)).toHaveValue('21287');

      await expect(page.locator(`[data-cy="active"]`)).not.toBeChecked();
      await page.locator(`[data-cy="active"]`).click();
      await expect(page.locator(`[data-cy="active"]`)).toBeChecked();

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === expertiseApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      expertise = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === expertisePageUrl);
    });
  });
});
