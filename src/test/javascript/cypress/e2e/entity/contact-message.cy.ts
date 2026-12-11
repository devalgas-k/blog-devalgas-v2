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

describe('ContactMessage e2e test', () => {
  const contactMessagePageUrl = '/contact-message';
  let username: string;
  let password: string;
  const contactMessageSample = {
    name: 'ding',
    email: '5Z*~@~K.>',
    subject: 'SERVICE',
    message: 'Li4vZmFrZS1kYXRhL2Jsb2IvaGlwc3Rlci50eHQ=',
    status: 'READ',
    createdAt: '2026-12-10T10:43:17.933Z',
  };

  let contactMessage;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/contact-messages+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/contact-messages').as('postEntityRequest');
    cy.intercept('DELETE', '/api/contact-messages/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (contactMessage) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/contact-messages/${contactMessage.id}`,
      }).then(() => {
        contactMessage = undefined;
      });
    }
  });

  it('ContactMessages menu should load ContactMessages page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('contact-message');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('ContactMessage').should('exist');
    cy.location('pathname').should('eq', contactMessagePageUrl);
  });

  describe('ContactMessage page', () => {
    it('should have translated page title', () => {
      cy.visit(contactMessagePageUrl);
      cy.getEntityHeading('ContactMessage').should('not.contain', 'blogDevalgasApp.contactMessage.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(contactMessagePageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create ContactMessage page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${contactMessagePageUrl}/new`);
        cy.getEntityCreateUpdateHeading('ContactMessage');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', contactMessagePageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/contact-messages',
          body: contactMessageSample,
        }).then(({ body }) => {
          contactMessage = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/contact-messages+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [contactMessage],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(contactMessagePageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details ContactMessage page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('contactMessage');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', contactMessagePageUrl);
      });

      it('edit button click should load edit ContactMessage page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('ContactMessage');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', contactMessagePageUrl);
      });

      it('edit button click should load edit ContactMessage page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('ContactMessage');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', contactMessagePageUrl);
      });

      it('last delete button click should delete instance of ContactMessage', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('contactMessage').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', contactMessagePageUrl);

        contactMessage = undefined;
      });
    });
  });

  describe('new ContactMessage page', () => {
    beforeEach(() => {
      cy.visit(contactMessagePageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('ContactMessage');
    });

    it('should create an instance of ContactMessage', () => {
      cy.get(`[data-cy="name"]`).type('marron loufoque');
      cy.get(`[data-cy="name"]`).should('have.value', 'marron loufoque');

      cy.get(`[data-cy="email"]`).type('f0@y0p.kb');
      cy.get(`[data-cy="email"]`).should('have.value', 'f0@y0p.kb');

      cy.get(`[data-cy="subject"]`).select('REGIE');

      cy.get(`[data-cy="message"]`).type('../fake-data/blob/hipster.txt');
      cy.get(`[data-cy="message"]`).invoke('val').should('match', new RegExp('../fake-data/blob/hipster.txt'));

      cy.get(`[data-cy="status"]`).select('REPLIED');

      cy.get(`[data-cy="createdAt"]`).type('2026-12-10T09:05');
      cy.get(`[data-cy="createdAt"]`).blur();
      cy.get(`[data-cy="createdAt"]`).should('have.value', '2026-12-10T09:05');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        contactMessage = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', contactMessagePageUrl);
    });
  });
});
