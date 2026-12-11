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

describe('Expertise e2e test', () => {
  const expertisePageUrl = '/expertise';
  let username: string;
  let password: string;
  const expertiseSample = { title: 'aigre', slug: 'cc-y', description: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=', active: true };

  let expertise;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/expertise+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/expertise').as('postEntityRequest');
    cy.intercept('DELETE', '/api/expertise/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (expertise) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/expertise/${expertise.id}`,
      }).then(() => {
        expertise = undefined;
      });
    }
  });

  it('Expertises menu should load Expertises page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('expertise');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('Expertise').should('exist');
    cy.location('pathname').should('eq', expertisePageUrl);
  });

  describe('Expertise page', () => {
    it('should have translated page title', () => {
      cy.visit(expertisePageUrl);
      cy.getEntityHeading('Expertise').should('not.contain', 'blogDevalgasApp.expertise.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(expertisePageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create Expertise page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${expertisePageUrl}/new`);
        cy.getEntityCreateUpdateHeading('Expertise');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', expertisePageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/expertise',
          body: expertiseSample,
        }).then(({ body }) => {
          expertise = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/expertise+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [expertise],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(expertisePageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details Expertise page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('expertise');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', expertisePageUrl);
      });

      it('edit button click should load edit Expertise page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Expertise');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', expertisePageUrl);
      });

      it('edit button click should load edit Expertise page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Expertise');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', expertisePageUrl);
      });

      it('last delete button click should delete instance of Expertise', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('expertise').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', expertisePageUrl);

        expertise = undefined;
      });
    });
  });

  describe('new Expertise page', () => {
    beforeEach(() => {
      cy.visit(expertisePageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('Expertise');
    });

    it('should create an instance of Expertise', () => {
      cy.get(`[data-cy="title"]`).type("maigre insolite d'abord");
      cy.get(`[data-cy="title"]`).should('have.value', "maigre insolite d'abord");

      cy.get(`[data-cy="slug"]`).type('2xo');
      cy.get(`[data-cy="slug"]`).should('have.value', '2xo');

      cy.get(`[data-cy="description"]`).type('../fake-data/blob/hipster.txt');
      cy.get(`[data-cy="description"]`).invoke('val').should('match', new RegExp('../fake-data/blob/hipster.txt'));

      cy.get(`[data-cy="icon"]`).type('arrière');
      cy.get(`[data-cy="icon"]`).should('have.value', 'arrière');

      cy.get(`[data-cy="displayOrder"]`).type('30742');
      cy.get(`[data-cy="displayOrder"]`).should('have.value', '30742');

      cy.get(`[data-cy="active"]`).should('not.be.checked');
      cy.get(`[data-cy="active"]`).click();
      cy.get(`[data-cy="active"]`).should('be.checked');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        expertise = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', expertisePageUrl);
    });
  });
});
