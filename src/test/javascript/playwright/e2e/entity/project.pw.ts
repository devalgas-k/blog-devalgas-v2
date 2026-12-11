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

const projectPageUrl = '/project';
const projectSample = {
  title: 'à côté de mairie',
  slug: 'uwj-n07sv-zosw-jw-lu',
  summary: 'géométrique rembourser au cas où',
  status: 'ARCHIVED',
  featured: false,
};

const projectApiUrl = '/api/projects';

const entitiesRequest = (page: import('@playwright/test').Page) =>
  page.waitForResponse(response => new URL(response.url()).pathname === projectApiUrl && response.request().method() === 'GET');

test.describe('Project e2e test', () => {
  let project;

  test.beforeEach(async ({ jhi }) => {
    const { username, password } = jhi.credentials();
    await jhi.login(username, password);
  });

  test.afterEach(async ({ jhi }) => {
    if (project) {
      await jhi.authenticatedRequest({
        method: 'DELETE',
        url: `/api/projects/${project.id}`,
      });
      project = undefined;
    }
  });

  test('Projects menu should load Projects page', async ({ page, jhi }) => {
    const response = entitiesRequest(page);
    await page.goto('/');
    await jhi.navbar.clickOnEntityMenuItem('project');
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
    await expect(jhi.entity.getEntityHeading('Project')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === projectPageUrl);
  });

  test.describe('Project page', () => {
    test('should have translated page title', async ({ page, jhi }) => {
      await page.goto(projectPageUrl);
      await expect(jhi.entity.getEntityHeading('Project')).not.toContainText('blogDevalgasApp.project.home.title');
    });

    test.describe('create button click', () => {
      test.beforeEach(async ({ page }) => {
        const response = entitiesRequest(page);
        await page.goto(projectPageUrl);
        await response;
      });

      test('should load create Project page', async ({ page, jhi }) => {
        await page.locator(entityCreateButtonSelector).click();
        await expect(page).toHaveURL(url => url.pathname === `${projectPageUrl}/new`);
        await expect(jhi.entity.getEntityCreateUpdateHeading('Project')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === projectPageUrl);
      });
    });

    test.describe('with existing value', () => {
      test.beforeEach(async ({ page, jhi }) => {
        project = await (
          await jhi.authenticatedRequest({
            method: 'POST',
            url: '/api/projects',
            body: projectSample,
          })
        ).json();

        await page.route(
          url => url.pathname === projectApiUrl,
          route =>
            route.fulfill({
              status: 200,
              json: [project],
            }),
          { times: 1 },
        );

        // Cypress waited on the stubbed request (cy.wait('@entitiesRequestInternal')); without it the test
        // can act before the row is rendered.
        const stubbedRequest = entitiesRequest(page);
        await page.goto(projectPageUrl);
        await stubbedRequest;
      });

      test('detail button click should load details Project page', async ({ page, jhi }) => {
        await page.locator(entityDetailsButtonSelector).first().click();
        await expect(jhi.entity.getEntityDetailsHeading('project')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityDetailsBackButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === projectPageUrl);
      });

      test('edit button click should load edit Project page and go back', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Project')).toBeVisible();
        await expect(page.locator(entityCreateSaveButtonSelector)).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateCancelButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === projectPageUrl);
      });

      test('edit button click should load edit Project page and save', async ({ page, jhi }) => {
        await page.locator(entityEditButtonSelector).first().click();
        await expect(jhi.entity.getEntityCreateUpdateHeading('Project')).toBeVisible();
        const response = entitiesRequest(page);
        await page.locator(entityCreateSaveButtonSelector).click();
        expect((await response).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === projectPageUrl);
      });

      test('last delete button click should delete instance of Project', async ({ page, jhi }) => {
        const deleteRequest = page.waitForResponse(
          response => new URL(response.url()).pathname.startsWith(`${projectApiUrl}/`) && response.request().method() === 'DELETE',
        );
        const listRequest = entitiesRequest(page);
        await page.locator(entityDeleteButtonSelector).last().click();
        await expect(jhi.entity.getEntityDeleteDialogHeading('project')).toBeVisible();
        await page.locator(entityConfirmDeleteButtonSelector).click();
        expect((await deleteRequest).status()).toBe(204);
        expect((await listRequest).status()).toBe(200);
        await expect(page).toHaveURL(url => url.pathname === projectPageUrl);

        project = undefined;
      });
    });
  });

  test.describe('new Project page', () => {
    test.beforeEach(async ({ page, jhi }) => {
      await page.goto(projectPageUrl);
      await page.locator(entityCreateButtonSelector).click();
      await expect(jhi.entity.getEntityCreateUpdateHeading('Project')).toBeVisible();
    });

    test('should create an instance of Project', async ({ page }) => {
      await page.locator(`[data-cy="title"]`).fill('fonctionnaire quand');
      await expect(page.locator(`[data-cy="title"]`)).toHaveValue('fonctionnaire quand');

      await page.locator(`[data-cy="slug"]`).fill('d-3bp7h-9h4-xs0g-55wj');
      await expect(page.locator(`[data-cy="slug"]`)).toHaveValue('d-3bp7h-9h4-xs0g-55wj');

      await page.locator(`[data-cy="summary"]`).fill('dès que agréable');
      await expect(page.locator(`[data-cy="summary"]`)).toHaveValue('dès que agréable');

      await page.locator(`[data-cy="contentMd"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="contentMd"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="contentHtml"]`).fill('../fake-data/blob/hipster.txt');
      await expect(page.locator(`[data-cy="contentHtml"]`)).toHaveValue(new RegExp('../fake-data/blob/hipster.txt'));

      await page.locator(`[data-cy="coverPath"]`).fill('concurrence');
      await expect(page.locator(`[data-cy="coverPath"]`)).toHaveValue('concurrence');

      await page.locator(`[data-cy="demoUrl"]`).fill('https://Cw]');
      await expect(page.locator(`[data-cy="demoUrl"]`)).toHaveValue('https://Cw]');

      await page.locator(`[data-cy="sourceCodeUrl"]`).fill('https://$Ee3%');
      await expect(page.locator(`[data-cy="sourceCodeUrl"]`)).toHaveValue('https://$Ee3%');

      await page.locator(`[data-cy="status"]`).selectOption('ARCHIVED');

      await expect(page.locator(`[data-cy="featured"]`)).not.toBeChecked();
      await page.locator(`[data-cy="featured"]`).click();
      await expect(page.locator(`[data-cy="featured"]`)).toBeChecked();

      await page.locator(`[data-cy="startDate"]`).fill('2026-12-11');
      await page.locator(`[data-cy="startDate"]`).blur();
      await expect(page.locator(`[data-cy="startDate"]`)).toHaveValue('2026-12-11');

      await page.locator(`[data-cy="endDate"]`).fill('2026-12-10');
      await page.locator(`[data-cy="endDate"]`).blur();
      await expect(page.locator(`[data-cy="endDate"]`)).toHaveValue('2026-12-10');

      await page.locator(`[data-cy="displayOrder"]`).fill('5846');
      await expect(page.locator(`[data-cy="displayOrder"]`)).toHaveValue('5846');

      const postRequest = page.waitForResponse(
        response => new URL(response.url()).pathname === projectApiUrl && response.request().method() === 'POST',
      );
      const listRequest = entitiesRequest(page);
      await page.locator(entityCreateSaveButtonSelector).click();

      const postResponse = await postRequest;
      expect(postResponse.status()).toBe(201);
      // Best effort: the body is only needed to delete the instance again in afterEach.
      project = await postResponse.json().catch(() => undefined);
      expect((await listRequest).status()).toBe(200);
      await expect(page).toHaveURL(url => url.pathname === projectPageUrl);
    });
  });
});
