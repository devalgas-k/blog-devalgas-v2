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

describe('NewsletterSubscription e2e test', () => {
  const newsletterSubscriptionPageUrl = '/newsletter-subscription';
  let username: string;
  let password: string;
  const newsletterSubscriptionSample = {
    email: '4Mj~G@s~$`.{',
    consent: true,
    consentAt: '2026-12-10T14:59:32.577Z',
    status: 'UNSUBSCRIBED',
    confirmationToken: '4328d71e-1176-48ca-9f31-a010573a66ea',
    unsubscribeToken: '41b9a854-a86e-4fdd-bf87-a2293b0138aa',
    createdAt: '2026-12-10T18:19:07.036Z',
  };

  let newsletterSubscription;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/newsletter-subscriptions+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/newsletter-subscriptions').as('postEntityRequest');
    cy.intercept('DELETE', '/api/newsletter-subscriptions/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (newsletterSubscription) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/newsletter-subscriptions/${newsletterSubscription.id}`,
      }).then(() => {
        newsletterSubscription = undefined;
      });
    }
  });

  it('NewsletterSubscriptions menu should load NewsletterSubscriptions page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('newsletter-subscription');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('NewsletterSubscription').should('exist');
    cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);
  });

  describe('NewsletterSubscription page', () => {
    it('should have translated page title', () => {
      cy.visit(newsletterSubscriptionPageUrl);
      cy.getEntityHeading('NewsletterSubscription').should('not.contain', 'blogDevalgasApp.newsletterSubscription.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(newsletterSubscriptionPageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create NewsletterSubscription page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${newsletterSubscriptionPageUrl}/new`);
        cy.getEntityCreateUpdateHeading('NewsletterSubscription');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/newsletter-subscriptions',
          body: newsletterSubscriptionSample,
        }).then(({ body }) => {
          newsletterSubscription = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/newsletter-subscriptions+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [newsletterSubscription],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(newsletterSubscriptionPageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details NewsletterSubscription page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('newsletterSubscription');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);
      });

      it('edit button click should load edit NewsletterSubscription page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('NewsletterSubscription');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);
      });

      it('edit button click should load edit NewsletterSubscription page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('NewsletterSubscription');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);
      });

      it('last delete button click should delete instance of NewsletterSubscription', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('newsletterSubscription').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);

        newsletterSubscription = undefined;
      });
    });
  });

  describe('new NewsletterSubscription page', () => {
    beforeEach(() => {
      cy.visit(newsletterSubscriptionPageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('NewsletterSubscription');
    });

    it('should create an instance of NewsletterSubscription', () => {
      cy.get(`[data-cy="email"]`).type(":w/I$'@[aN-.G+2");
      cy.get(`[data-cy="email"]`).should('have.value', ":w/I$'@[aN-.G+2");

      cy.get(`[data-cy="consent"]`).should('not.be.checked');
      cy.get(`[data-cy="consent"]`).click();
      cy.get(`[data-cy="consent"]`).should('be.checked');

      cy.get(`[data-cy="consentAt"]`).type('2026-12-10T18:06');
      cy.get(`[data-cy="consentAt"]`).blur();
      cy.get(`[data-cy="consentAt"]`).should('have.value', '2026-12-10T18:06');

      cy.get(`[data-cy="status"]`).select('PENDING');

      cy.get(`[data-cy="confirmationToken"]`).type('6c2dc143-ae39-4151-ad07-7478a8536201');
      cy.get(`[data-cy="confirmationToken"]`).invoke('val').should('match', new RegExp('6c2dc143-ae39-4151-ad07-7478a8536201'));

      cy.get(`[data-cy="unsubscribeToken"]`).type('b38d7a52-0bda-4d09-ac70-e23cae8f75d6');
      cy.get(`[data-cy="unsubscribeToken"]`).invoke('val').should('match', new RegExp('b38d7a52-0bda-4d09-ac70-e23cae8f75d6'));

      cy.get(`[data-cy="createdAt"]`).type('2026-12-10T12:30');
      cy.get(`[data-cy="createdAt"]`).blur();
      cy.get(`[data-cy="createdAt"]`).should('have.value', '2026-12-10T12:30');

      cy.get(`[data-cy="confirmedAt"]`).type('2026-12-10T21:06');
      cy.get(`[data-cy="confirmedAt"]`).blur();
      cy.get(`[data-cy="confirmedAt"]`).should('have.value', '2026-12-10T21:06');

      cy.get(`[data-cy="unsubscribedAt"]`).type('2026-12-10T17:56');
      cy.get(`[data-cy="unsubscribedAt"]`).blur();
      cy.get(`[data-cy="unsubscribedAt"]`).should('have.value', '2026-12-10T17:56');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        newsletterSubscription = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', newsletterSubscriptionPageUrl);
    });
  });
});
