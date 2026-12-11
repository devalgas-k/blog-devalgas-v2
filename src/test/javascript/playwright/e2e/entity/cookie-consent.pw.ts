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

const cookieConsentPageUrl = '/cookie-consent';
const cookieConsentSample = {
  visitorKey: 'assez',
  policyVersion: 'atteindre aussitôt',
  analytics: true,
  action: 'ACCEPT_ALL',
  consentAt: '2026-12-10T18:26:35.344Z',
};

const cookieConsentApiUrl = '/api/cookie-consents';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === cookieConsentApiUrl && response.request().method() === 'GET');

test.describe('CookieConsent e2e test', () => {
  let cookieConsent;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (cookieConsent) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/cookie-consents/${cookieConsent.id}`,
      });
      cookieConsent = undefined;
    }
  });

  test('CookieConsents menu should load CookieConsents page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('cookie-consent');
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
    await expect(jhi.entity.getEntityHeading('CookieConsent')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);
  });

  test.describe('CookieConsent page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(cookieConsentPageUrl);
      await expect(jhi.entity.getEntityHeading('CookieConsent')).not.toContainText('blogDevalgasApp.cookieConsent.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(cookieConsentPageUrl);
        await response;
      });

      test('should load create CookieConsent page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${cookieConsentPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('CookieConsent')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        cookieConsent = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/cookie-consents',
            body: cookieConsentSample,
          })
        ).json();

        await page.route(
          url => url.pathname === cookieConsentApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [cookieConsent],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(cookieConsentPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details CookieConsent page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('cookieConsent')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);
      });

      test('edit button click should load edit CookieConsent page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('CookieConsent')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);
      });

      test('edit button click should load edit CookieConsent page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('CookieConsent')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);
      });

      test('last delete button click should delete instance of CookieConsent', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${cookieConsentApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('cookieConsent')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);

        cookieConsent = undefined;
      });
    });
  });

  test.describe('new CookieConsent page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(cookieConsentPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('CookieConsent')).toBeVisible();
    });

    test('should create an instance of CookieConsent', async ({ page }) => {
      await page.locator(`[data-cy="visitorKey"]`).fill('afficher en faveur de aussi');
      await expect(page.locator(`[data-cy="visitorKey"]`)).toHaveValue('afficher en faveur de aussi');

      await page.locator(`[data-cy="policyVersion"]`).fill('pauvre communauté étudiante');
      await expect(page.locator(`[data-cy="policyVersion"]`)).toHaveValue('pauvre communauté étudiante');

      await expect(page.locator(`[data-cy="analytics"]`)).not.toBeChecked();
      await page.locator(`[data-cy="analytics"]`).click();
      await expect(page.locator(`[data-cy="analytics"]`)).toBeChecked();

      await page.locator(`[data-cy="action"]`).selectOption('ACCEPT_ALL');

      await page.locator(`[data-cy="consentAt"]`).fill('2026-12-10T12:15');
      await page.locator(`[data-cy="consentAt"]`).blur();
      await expect(page.locator(`[data-cy="consentAt"]`)).toHaveValue('2026-12-10T12:15');

      await page.locator(`[data-cy="withdrawnAt"]`).fill('2026-12-10T16:56');
      await page.locator(`[data-cy="withdrawnAt"]`).blur();
      await expect(page.locator(`[data-cy="withdrawnAt"]`)).toHaveValue('2026-12-10T16:56');

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === cookieConsentApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      cookieConsent = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === cookieConsentPageUrl);
    });
  });
});
