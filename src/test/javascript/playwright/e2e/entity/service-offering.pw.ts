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

const serviceOfferingPageUrl = '/service-offering';
const serviceOfferingSample = {
  title: 'agir habiller demeurer',
  slug: 'r8ub5c-nt-9y8',
  type: 'FORFAIT',
  description: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
  active: true,
};

const serviceOfferingApiUrl = '/api/service-offerings';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === serviceOfferingApiUrl && response.request().method() === 'GET');

test.describe('ServiceOffering e2e test', () => {
  let serviceOffering;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (serviceOffering) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/service-offerings/${serviceOffering.id}`,
      });
      serviceOffering = undefined;
    }
  });

  test('ServiceOfferings menu should load ServiceOfferings page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('service-offering');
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
    await expect(jhi.entity.getEntityHeading('ServiceOffering')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);
  });

  test.describe('ServiceOffering page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(serviceOfferingPageUrl);
      await expect(jhi.entity.getEntityHeading('ServiceOffering')).not.toContainText('blogDevalgasApp.serviceOffering.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(serviceOfferingPageUrl);
        await response;
      });

      test('should load create ServiceOffering page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${serviceOfferingPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('ServiceOffering')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        serviceOffering = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/service-offerings',
            body: serviceOfferingSample,
          })
        ).json();

        await page.route(
          url => url.pathname === serviceOfferingApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [serviceOffering],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(serviceOfferingPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details ServiceOffering page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('serviceOffering')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);
      });

      test('edit button click should load edit ServiceOffering page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('ServiceOffering')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);
      });

      test('edit button click should load edit ServiceOffering page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('ServiceOffering')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);
      });

      test('last delete button click should delete instance of ServiceOffering', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${serviceOfferingApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('serviceOffering')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);

        serviceOffering = undefined;
      });
    });
  });

  test.describe('new ServiceOffering page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(serviceOfferingPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('ServiceOffering')).toBeVisible();
    });

    test('should create an instance of ServiceOffering', async ({ page }) => {
      await page.locator(`[data-cy="title"]`).fill('fourbe');
      await expect(page.locator(`[data-cy="title"]`)).toHaveValue('fourbe');

      await page.locator(`[data-cy="slug"]`).fill('ch3ik9-j4-7fy212-7-wyio');
      await expect(page.locator(`[data-cy="slug"]`)).toHaveValue('ch3ik9-j4-7fy212-7-wyio');

      await page.locator(`[data-cy="type"]`).selectOption('REGIE');

      await page.locator(`[data-cy="description"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="description"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="priceFrom"]`).fill('27313.19');
      await expect(page.locator(`[data-cy="priceFrom"]`)).toHaveValue('27313.19');

      await page.locator(`[data-cy="currency"]`).fill('IOW');
      await expect(page.locator(`[data-cy="currency"]`)).toHaveValue('IOW');

      await page.locator(`[data-cy="priceLabel"]`).fill('cot cot au défaut de en dehors de');
      await expect(page.locator(`[data-cy="priceLabel"]`)).toHaveValue('cot cot au défaut de en dehors de');

      await page.locator(`[data-cy="displayOrder"]`).fill('27623');
      await expect(page.locator(`[data-cy="displayOrder"]`)).toHaveValue('27623');

      await expect(page.locator(`[data-cy="active"]`)).not.toBeChecked();
      await page.locator(`[data-cy="active"]`).click();
      await expect(page.locator(`[data-cy="active"]`)).toBeChecked();

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === serviceOfferingApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      serviceOffering = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === serviceOfferingPageUrl);
    });
  });
});
