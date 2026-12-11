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

const contactMessagePageUrl = '/contact-message';
const contactMessageSample = {
  name: 'ailleurs errer comme',
  email: '2>;$@B.q3.',
  subject: 'REGIE',
  message: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
  status: 'REPLIED',
  createdAt: '2026-12-10T12:43:02.228Z',
};

const contactMessageApiUrl = '/api/contact-messages';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === contactMessageApiUrl && response.request().method() === 'GET');

test.describe('ContactMessage e2e test', () => {
  let contactMessage;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (contactMessage) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/contact-messages/${contactMessage.id}`,
      });
      contactMessage = undefined;
    }
  });

  test('ContactMessages menu should load ContactMessages page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('contact-message');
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
    await expect(jhi.entity.getEntityHeading('ContactMessage')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);
  });

  test.describe('ContactMessage page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(contactMessagePageUrl);
      await expect(jhi.entity.getEntityHeading('ContactMessage')).not.toContainText('blogDevalgasApp.contactMessage.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(contactMessagePageUrl);
        await response;
      });

      test('should load create ContactMessage page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${contactMessagePageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('ContactMessage')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        contactMessage = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/contact-messages',
            body: contactMessageSample,
          })
        ).json();

        await page.route(
          url => url.pathname === contactMessageApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [contactMessage],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(contactMessagePageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details ContactMessage page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('contactMessage')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);
      });

      test('edit button click should load edit ContactMessage page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('ContactMessage')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);
      });

      test('edit button click should load edit ContactMessage page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('ContactMessage')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);
      });

      test('last delete button click should delete instance of ContactMessage', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${contactMessageApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('contactMessage')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);

        contactMessage = undefined;
      });
    });
  });

  test.describe('new ContactMessage page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(contactMessagePageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('ContactMessage')).toBeVisible();
    });

    test('should create an instance of ContactMessage', async ({ page }) => {
      await page.locator(`[data-cy="name"]`).fill('jeune enfant');
      await expect(page.locator(`[data-cy="name"]`)).toHaveValue('jeune enfant');

      await page.locator(`[data-cy="email"]`).fill('>6J%@z4.w');
      await expect(page.locator(`[data-cy="email"]`)).toHaveValue('>6J%@z4.w');

      await page.locator(`[data-cy="subject"]`).selectOption('APPLICATION_WEB');

      await page.locator(`[data-cy="message"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="message"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="status"]`).selectOption('ARCHIVED');

      await page.locator(`[data-cy="createdAt"]`).fill('2026-12-11T01:02');
      await page.locator(`[data-cy="createdAt"]`).blur();
      await expect(page.locator(`[data-cy="createdAt"]`)).toHaveValue('2026-12-11T01:02');

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === contactMessageApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      contactMessage = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === contactMessagePageUrl);
    });
  });
});
