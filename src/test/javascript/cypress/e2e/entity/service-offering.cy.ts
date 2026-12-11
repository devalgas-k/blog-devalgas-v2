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

describe('ServiceOffering e2e test', () => {
  const serviceOfferingPageUrl = '/service-offering';
  let username: string;
  let password: string;
  const serviceOfferingSample = {
    title: 'depuis',
    slug: 'g0',
    type: 'REGIE',
    description: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
    active: true,
  };

  let serviceOffering;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/service-offerings+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/service-offerings').as('postEntityRequest');
    cy.intercept('DELETE', '/api/service-offerings/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (serviceOffering) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/service-offerings/${serviceOffering.id}`,
      }).then(() => {
        serviceOffering = undefined;
      });
    }
  });

  it('ServiceOfferings menu should load ServiceOfferings page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('service-offering');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('ServiceOffering').should('exist');
    cy.location('pathname').should('eq', serviceOfferingPageUrl);
  });

  describe('ServiceOffering page', () => {
    it('should have translated page title', () => {
      cy.visit(serviceOfferingPageUrl);
      cy.getEntityHeading('ServiceOffering').should('not.contain', 'blogDevalgasApp.serviceOffering.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(serviceOfferingPageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create ServiceOffering page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${serviceOfferingPageUrl}/new`);
        cy.getEntityCreateUpdateHeading('ServiceOffering');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', serviceOfferingPageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/service-offerings',
          body: serviceOfferingSample,
        }).then(({ body }) => {
          serviceOffering = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/service-offerings+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [serviceOffering],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(serviceOfferingPageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details ServiceOffering page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('serviceOffering');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', serviceOfferingPageUrl);
      });

      it('edit button click should load edit ServiceOffering page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('ServiceOffering');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', serviceOfferingPageUrl);
      });

      it('edit button click should load edit ServiceOffering page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('ServiceOffering');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', serviceOfferingPageUrl);
      });

      it('last delete button click should delete instance of ServiceOffering', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('serviceOffering').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', serviceOfferingPageUrl);

        serviceOffering = undefined;
      });
    });
  });

  describe('new ServiceOffering page', () => {
    beforeEach(() => {
      cy.visit(serviceOfferingPageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('ServiceOffering');
    });

    it('should create an instance of ServiceOffering', () => {
      cy.get(`[data-cy="title"]`).type('rapide cyan défier');
      cy.get(`[data-cy="title"]`).should('have.value', 'rapide cyan défier');

      cy.get(`[data-cy="slug"]`).type('uximm-cm3s-0-r06-45');
      cy.get(`[data-cy="slug"]`).should('have.value', 'uximm-cm3s-0-r06-45');

      cy.get(`[data-cy="type"]`).select('REGIE');

      cy.get(`[data-cy="description"]`).type('../fake-data/blob/hipster.txt');
      cy.get(`[data-cy="description"]`).invoke('val').should('match', new RegExp('../fake-data/blob/hipster.txt'));

      cy.get(`[data-cy="priceFrom"]`).type('22651.78');
      cy.get(`[data-cy="priceFrom"]`).should('have.value', '22651.78');

      cy.get(`[data-cy="currency"]`).type('CNT');
      cy.get(`[data-cy="currency"]`).should('have.value', 'CNT');

      cy.get(`[data-cy="priceLabel"]`).type('oups');
      cy.get(`[data-cy="priceLabel"]`).should('have.value', 'oups');

      cy.get(`[data-cy="displayOrder"]`).type('6756');
      cy.get(`[data-cy="displayOrder"]`).should('have.value', '6756');

      cy.get(`[data-cy="active"]`).should('not.be.checked');
      cy.get(`[data-cy="active"]`).click();
      cy.get(`[data-cy="active"]`).should('be.checked');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        serviceOffering = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', serviceOfferingPageUrl);
    });
  });
});
