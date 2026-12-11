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

const newsletterSubscriptionPageUrl = '/newsletter-subscription';
const newsletterSubscriptionSample = {
  email: 'Y7@E>K1.%q>55',
  consent: true,
  consentAt: '2026-12-10T21:17:43.963Z',
  status: 'CONFIRMED',
  confirmationToken: '20c8b90c-616f-4032-a4e7-1bbc7a7fd80a',
  unsubscribeToken: 'dc885a1d-c236-4055-a364-1850813f003c',
  createdAt: '2026-12-10T10:29:54.099Z',
};

const newsletterSubscriptionApiUrl = '/api/newsletter-subscriptions';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(
    response => new URL(response.url()).pathname === newsletterSubscriptionApiUrl && response.request().method() === 'GET',
  );

test.describe('NewsletterSubscription e2e test', () => {
  let newsletterSubscription;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (newsletterSubscription) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/newsletter-subscriptions/${newsletterSubscription.id}`,
      });
      newsletterSubscription = undefined;
    }
  });

  test('NewsletterSubscriptions menu should load NewsletterSubscriptions page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('newsletter-subscription');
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
    await expect(jhi.entity.getEntityHeading('NewsletterSubscription')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);
  });

  test.describe('NewsletterSubscription page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(newsletterSubscriptionPageUrl);
      await expect(jhi.entity.getEntityHeading('NewsletterSubscription')).not.toContainText(
        'blogDevalgasApp.newsletterSubscription.home.title',
      );
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(newsletterSubscriptionPageUrl);
        await response;
      });

      test('should load create NewsletterSubscription page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${newsletterSubscriptionPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('NewsletterSubscription')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        newsletterSubscription = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/newsletter-subscriptions',
            body: newsletterSubscriptionSample,
          })
        ).json();

        await page.route(
          url => url.pathname === newsletterSubscriptionApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [newsletterSubscription],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(newsletterSubscriptionPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details NewsletterSubscription page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('newsletterSubscription')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);
      });

      test('edit button click should load edit NewsletterSubscription page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('NewsletterSubscription')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);
      });

      test('edit button click should load edit NewsletterSubscription page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('NewsletterSubscription')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);
      });

      test('last delete button click should delete instance of NewsletterSubscription', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response =>
            new URL(response.url()).pathname.startsWith(`${newsletterSubscriptionApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('newsletterSubscription')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);

        newsletterSubscription = undefined;
      });
    });
  });

  test.describe('new NewsletterSubscription page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(newsletterSubscriptionPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('NewsletterSubscription')).toBeVisible();
    });

    test('should create an instance of NewsletterSubscription', async ({ page }) => {
      await page.locator(`[data-cy="email"]`).fill("Z,2K@b$=y.'");
      await expect(page.locator(`[data-cy="email"]`)).toHaveValue("Z,2K@b$=y.'");

      await expect(page.locator(`[data-cy="consent"]`)).not.toBeChecked();
      await page.locator(`[data-cy="consent"]`).click();
      await expect(page.locator(`[data-cy="consent"]`)).toBeChecked();

      await page.locator(`[data-cy="consentAt"]`).fill('2026-12-10T18:12');
      await page.locator(`[data-cy="consentAt"]`).blur();
      await expect(page.locator(`[data-cy="consentAt"]`)).toHaveValue('2026-12-10T18:12');

      await page.locator(`[data-cy="status"]`).selectOption('UNSUBSCRIBED');

      await page.locator(`[data-cy="confirmationToken"]`).fill('2c8840ac-f064-46cd-a3ee-eb06a89933fe');
      await expect(page.locator(`[data-cy="confirmationToken"]`)).toHaveValue(new RegExp('2c8840ac-f064-46cd-a3ee-eb06a89933fe'));

      await page.locator(`[data-cy="unsubscribeToken"]`).fill('098d447a-3eb4-4333-95fa-40cc85029fb7');
      await expect(page.locator(`[data-cy="unsubscribeToken"]`)).toHaveValue(new RegExp('098d447a-3eb4-4333-95fa-40cc85029fb7'));

      await page.locator(`[data-cy="createdAt"]`).fill('2026-12-11T02:16');
      await page.locator(`[data-cy="createdAt"]`).blur();
      await expect(page.locator(`[data-cy="createdAt"]`)).toHaveValue('2026-12-11T02:16');

      await page.locator(`[data-cy="confirmedAt"]`).fill('2026-12-10T14:31');
      await page.locator(`[data-cy="confirmedAt"]`).blur();
      await expect(page.locator(`[data-cy="confirmedAt"]`)).toHaveValue('2026-12-10T14:31');

      await page.locator(`[data-cy="unsubscribedAt"]`).fill('2026-12-10T22:49');
      await page.locator(`[data-cy="unsubscribedAt"]`).blur();
      await expect(page.locator(`[data-cy="unsubscribedAt"]`)).toHaveValue('2026-12-10T22:49');

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === newsletterSubscriptionApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      newsletterSubscription = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === newsletterSubscriptionPageUrl);
    });
  });
});
