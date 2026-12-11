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

describe('CookieConsent e2e test', () => {
  const cookieConsentPageUrl = '/cookie-consent';
  let username: string;
  let password: string;
  const cookieConsentSample = {
    visitorKey: 'égoïste par même si',
    policyVersion: 'y sincère',
    analytics: true,
    action: 'ACCEPT_ALL',
    consentAt: '2026-12-11T07:06:11.653Z',
  };

  let cookieConsent;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/cookie-consents+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/cookie-consents').as('postEntityRequest');
    cy.intercept('DELETE', '/api/cookie-consents/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (cookieConsent) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/cookie-consents/${cookieConsent.id}`,
      }).then(() => {
        cookieConsent = undefined;
      });
    }
  });

  it('CookieConsents menu should load CookieConsents page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('cookie-consent');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('CookieConsent').should('exist');
    cy.location('pathname').should('eq', cookieConsentPageUrl);
  });

  describe('CookieConsent page', () => {
    it('should have translated page title', () => {
      cy.visit(cookieConsentPageUrl);
      cy.getEntityHeading('CookieConsent').should('not.contain', 'blogDevalgasApp.cookieConsent.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(cookieConsentPageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create CookieConsent page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${cookieConsentPageUrl}/new`);
        cy.getEntityCreateUpdateHeading('CookieConsent');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', cookieConsentPageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/cookie-consents',
          body: cookieConsentSample,
        }).then(({ body }) => {
          cookieConsent = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/cookie-consents+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [cookieConsent],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(cookieConsentPageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details CookieConsent page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('cookieConsent');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', cookieConsentPageUrl);
      });

      it('edit button click should load edit CookieConsent page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('CookieConsent');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', cookieConsentPageUrl);
      });

      it('edit button click should load edit CookieConsent page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('CookieConsent');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', cookieConsentPageUrl);
      });

      it('last delete button click should delete instance of CookieConsent', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('cookieConsent').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', cookieConsentPageUrl);

        cookieConsent = undefined;
      });
    });
  });

  describe('new CookieConsent page', () => {
    beforeEach(() => {
      cy.visit(cookieConsentPageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('CookieConsent');
    });

    it('should create an instance of CookieConsent', () => {
      cy.get(`[data-cy="visitorKey"]`).type('amorphe si bien que');
      cy.get(`[data-cy="visitorKey"]`).should('have.value', 'amorphe si bien que');

      cy.get(`[data-cy="policyVersion"]`).type('toc-toc vraiment');
      cy.get(`[data-cy="policyVersion"]`).should('have.value', 'toc-toc vraiment');

      cy.get(`[data-cy="analytics"]`).should('not.be.checked');
      cy.get(`[data-cy="analytics"]`).click();
      cy.get(`[data-cy="analytics"]`).should('be.checked');

      cy.get(`[data-cy="action"]`).select('ACCEPT_ALL');

      cy.get(`[data-cy="consentAt"]`).type('2026-12-10T20:01');
      cy.get(`[data-cy="consentAt"]`).blur();
      cy.get(`[data-cy="consentAt"]`).should('have.value', '2026-12-10T20:01');

      cy.get(`[data-cy="withdrawnAt"]`).type('2026-12-10T22:25');
      cy.get(`[data-cy="withdrawnAt"]`).blur();
      cy.get(`[data-cy="withdrawnAt"]`).should('have.value', '2026-12-10T22:25');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        cookieConsent = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', cookieConsentPageUrl);
    });
  });
});
