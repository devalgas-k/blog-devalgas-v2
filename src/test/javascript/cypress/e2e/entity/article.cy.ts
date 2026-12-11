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

describe('Article e2e test', () => {
  const articlePageUrl = '/article';
  let username: string;
  let password: string;
  const articleSample = {
    title: 'adversaire à la merci géométrique',
    slug: 'd0-a6v-naa-3m-5m9v-5',
    excerpt: 'secouer foule',
    contentMd: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
    contentHtml: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
    renderVersion: 22961,
    status: 'PUBLISHED',
    updatedAt: '2026-12-11T03:45:30.754Z',
  };

  let article;
  let category;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    // create an instance at the required relationship entity:
    cy.authenticatedRequest({
      method: 'POST',
      url: '/api/categories',
      body: { name: 'envers croâ', slug: '2sodq1-foe-w', description: 'devant' },
    }).then(({ body }) => {
      category = body;
    });
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/articles+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/articles').as('postEntityRequest');
    cy.intercept('DELETE', '/api/articles/*').as('deleteEntityRequest');
  });

  beforeEach(() => {
    // Simulate relationships api for better performance and reproducibility.
    cy.intercept('GET', '/api/categories', {
      statusCode: 200,
      body: [category],
    });

    cy.intercept('GET', '/api/tags', {
      statusCode: 200,
      body: [],
    });
  });

  afterEach(() => {
    if (article) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/articles/${article.id}`,
      }).then(() => {
        article = undefined;
      });
    }
  });

  afterEach(() => {
    if (category) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/categories/${category.id}`,
      }).then(() => {
        category = undefined;
      });
    }
  });

  it('Articles menu should load Articles page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('article');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('Article').should('exist');
    cy.location('pathname').should('eq', articlePageUrl);
  });

  describe('Article page', () => {
    it('should have translated page title', () => {
      cy.visit(articlePageUrl);
      cy.getEntityHeading('Article').should('not.contain', 'blogDevalgasApp.article.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(articlePageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create Article page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${articlePageUrl}/new`);
        cy.getEntityCreateUpdateHeading('Article');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', articlePageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/articles',
          body: {
            ...articleSample,
            category,
          },
        }).then(({ body }) => {
          article = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/articles+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [article],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(articlePageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details Article page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('article');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', articlePageUrl);
      });

      it('edit button click should load edit Article page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Article');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', articlePageUrl);
      });

      it('edit button click should load edit Article page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Article');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', articlePageUrl);
      });

      it('last delete button click should delete instance of Article', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('article').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', articlePageUrl);

        article = undefined;
      });
    });
  });

  describe('new Article page', () => {
    beforeEach(() => {
      cy.visit(articlePageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('Article');
    });

    it('should create an instance of Article', () => {
      cy.get(`[data-cy="title"]`).type('vroum nonobstant en plus de');
      cy.get(`[data-cy="title"]`).should('have.value', 'vroum nonobstant en plus de');

      cy.get(`[data-cy="slug"]`).type('z5-7vh0e');
      cy.get(`[data-cy="slug"]`).should('have.value', 'z5-7vh0e');

      cy.get(`[data-cy="excerpt"]`).type('porte-parole lectorat areu areu');
      cy.get(`[data-cy="excerpt"]`).should('have.value', 'porte-parole lectorat areu areu');

      cy.get(`[data-cy="contentMd"]`).type('../fake-data/blob/hipster.txt');
      cy.get(`[data-cy="contentMd"]`).invoke('val').should('match', new RegExp('../fake-data/blob/hipster.txt'));

      cy.get(`[data-cy="contentHtml"]`).type('../fake-data/blob/hipster.txt');
      cy.get(`[data-cy="contentHtml"]`).invoke('val').should('match', new RegExp('../fake-data/blob/hipster.txt'));

      cy.get(`[data-cy="renderVersion"]`).type('28996');
      cy.get(`[data-cy="renderVersion"]`).should('have.value', '28996');

      cy.get(`[data-cy="coverPath"]`).type('si bien que à condition que autour de');
      cy.get(`[data-cy="coverPath"]`).should('have.value', 'si bien que à condition que autour de');

      cy.get(`[data-cy="status"]`).select('PUBLISHED');

      cy.get(`[data-cy="publishedAt"]`).type('2026-12-10T11:53');
      cy.get(`[data-cy="publishedAt"]`).blur();
      cy.get(`[data-cy="publishedAt"]`).should('have.value', '2026-12-10T11:53');

      cy.get(`[data-cy="updatedAt"]`).type('2026-12-10T12:16');
      cy.get(`[data-cy="updatedAt"]`).blur();
      cy.get(`[data-cy="updatedAt"]`).should('have.value', '2026-12-10T12:16');

      cy.get(`[data-cy="readingTime"]`).type('25245');
      cy.get(`[data-cy="readingTime"]`).should('have.value', '25245');

      cy.get(`[data-cy="seoTitle"]`).type('ouch vouloir hystérique');
      cy.get(`[data-cy="seoTitle"]`).should('have.value', 'ouch vouloir hystérique');

      cy.get(`[data-cy="seoDescription"]`).type('cocorico');
      cy.get(`[data-cy="seoDescription"]`).should('have.value', 'cocorico');

      cy.get(`[data-cy="category"]`).select(1);

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        article = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', articlePageUrl);
    });
  });
});
