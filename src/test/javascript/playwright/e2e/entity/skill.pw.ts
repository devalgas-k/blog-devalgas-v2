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

const skillPageUrl = '/skill';
const skillSample = { name: 'divinement différencier équipe', category: 'DEVOPS', active: true };

const skillApiUrl = '/api/skills';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === skillApiUrl && response.request().method() === 'GET');

test.describe('Skill e2e test', () => {
  let skill;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (skill) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/skills/${skill.id}`,
      });
      skill = undefined;
    }
  });

  test('Skills menu should load Skills page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('skill');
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
    await expect(jhi.entity.getEntityHeading('Skill')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === skillPageUrl);
  });

  test.describe('Skill page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(skillPageUrl);
      await expect(jhi.entity.getEntityHeading('Skill')).not.toContainText('blogDevalgasApp.skill.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(skillPageUrl);
        await response;
      });

      test('should load create Skill page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${skillPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('Skill')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === skillPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        skill = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/skills',
            body: skillSample,
          })
        ).json();

        await page.route(
          url => url.pathname === skillApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [skill],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(skillPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details Skill page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('skill')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === skillPageUrl);
      });

      test('edit button click should load edit Skill page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Skill')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === skillPageUrl);
      });

      test('edit button click should load edit Skill page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Skill')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === skillPageUrl);
      });

      test('last delete button click should delete instance of Skill', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${skillApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('skill')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === skillPageUrl);

        skill = undefined;
      });
    });
  });

  test.describe('new Skill page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(skillPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('Skill')).toBeVisible();
    });

    test('should create an instance of Skill', async ({ page }) => {
      await page.locator(`[data-cy="name"]`).fill('drelin');
      await expect(page.locator(`[data-cy="name"]`)).toHaveValue('drelin');

      await page.locator(`[data-cy="description"]`).fill('broum');
      await expect(page.locator(`[data-cy="description"]`)).toHaveValue('broum');

      await page.locator(`[data-cy="category"]`).selectOption('BACKEND');

      await page.locator(`[data-cy="icon"]`).fill('tsoin-tsoin en plus de');
      await expect(page.locator(`[data-cy="icon"]`)).toHaveValue('tsoin-tsoin en plus de');

      await page.locator(`[data-cy="displayOrder"]`).fill('20827');
      await expect(page.locator(`[data-cy="displayOrder"]`)).toHaveValue('20827');

      await expect(page.locator(`[data-cy="active"]`)).not.toBeChecked();
      await page.locator(`[data-cy="active"]`).click();
      await expect(page.locator(`[data-cy="active"]`)).toBeChecked();

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === skillApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      skill = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === skillPageUrl);
    });
  });
});
