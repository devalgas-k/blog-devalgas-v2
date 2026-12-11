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

describe('Technology e2e test', () => {
  const technologyPageUrl = '/technology';
  let username: string;
  let password: string;
  const technologySample = { name: 'blablabla inciter', category: 'DEVOPS', active: true };

  let technology;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/technologies+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/technologies').as('postEntityRequest');
    cy.intercept('DELETE', '/api/technologies/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (technology) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/technologies/${technology.id}`,
      }).then(() => {
        technology = undefined;
      });
    }
  });

  it('Technologies menu should load Technologies page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('technology');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('Technology').should('exist');
    cy.location('pathname').should('eq', technologyPageUrl);
  });

  describe('Technology page', () => {
    it('should have translated page title', () => {
      cy.visit(technologyPageUrl);
      cy.getEntityHeading('Technology').should('not.contain', 'blogDevalgasApp.technology.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(technologyPageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create Technology page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${technologyPageUrl}/new`);
        cy.getEntityCreateUpdateHeading('Technology');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', technologyPageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/technologies',
          body: technologySample,
        }).then(({ body }) => {
          technology = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/technologies+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [technology],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(technologyPageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details Technology page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('technology');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', technologyPageUrl);
      });

      it('edit button click should load edit Technology page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Technology');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', technologyPageUrl);
      });

      it('edit button click should load edit Technology page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Technology');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', technologyPageUrl);
      });

      it('last delete button click should delete instance of Technology', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('technology').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', technologyPageUrl);

        technology = undefined;
      });
    });
  });

  describe('new Technology page', () => {
    beforeEach(() => {
      cy.visit(technologyPageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('Technology');
    });

    it('should create an instance of Technology', () => {
      cy.get(`[data-cy="name"]`).type('en bas de altruiste de par');
      cy.get(`[data-cy="name"]`).should('have.value', 'en bas de altruiste de par');

      cy.get(`[data-cy="category"]`).select('OBSERVABILITY');

      cy.get(`[data-cy="logoPath"]`).type('fourbe');
      cy.get(`[data-cy="logoPath"]`).should('have.value', 'fourbe');

      cy.get(`[data-cy="websiteUrl"]`).type('https://{x9!hd');
      cy.get(`[data-cy="websiteUrl"]`).should('have.value', 'https://{x9!hd');

      cy.get(`[data-cy="displayOrder"]`).type('13290');
      cy.get(`[data-cy="displayOrder"]`).should('have.value', '13290');

      cy.get(`[data-cy="active"]`).should('not.be.checked');
      cy.get(`[data-cy="active"]`).click();
      cy.get(`[data-cy="active"]`).should('be.checked');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        technology = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', technologyPageUrl);
    });
  });
});
