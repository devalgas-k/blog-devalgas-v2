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

describe('Skill e2e test', () => {
  const skillPageUrl = '/skill';
  let username: string;
  let password: string;
  const skillSample = { name: 'abîmer outre peu', category: 'BACKEND', active: true };

  let skill;

  before(() => {
    cy.credentials().then(credentials => {
      ({ username, password } = credentials);
    });
  });

  beforeEach(() => {
    cy.login(username, password);
  });

  beforeEach(() => {
    cy.intercept('GET', '/api/skills+(?*|)').as('entitiesRequest');
    cy.intercept('POST', '/api/skills').as('postEntityRequest');
    cy.intercept('DELETE', '/api/skills/*').as('deleteEntityRequest');
  });

  afterEach(() => {
    if (skill) {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `/api/skills/${skill.id}`,
      }).then(() => {
        skill = undefined;
      });
    }
  });

  it('Skills menu should load Skills page', () => {
    cy.visit('/');
    cy.clickOnEntityMenuItem('skill');
    cy.wait('@entitiesRequest').then(({ response }) => {
      if (response?.body.length === 0) {
        cy.get(entityTableSelector).should('not.exist');
      } else {
        cy.get(entityTableSelector).should('exist');
      }
    });
    cy.getEntityHeading('Skill').should('exist');
    cy.location('pathname').should('eq', skillPageUrl);
  });

  describe('Skill page', () => {
    it('should have translated page title', () => {
      cy.visit(skillPageUrl);
      cy.getEntityHeading('Skill').should('not.contain', 'blogDevalgasApp.skill.home.title');
    });

    describe('create button click', () => {
      beforeEach(() => {
        cy.visit(skillPageUrl);
        cy.wait('@entitiesRequest');
      });

      it('should load create Skill page', () => {
        cy.get(entityCreateButtonSelector).click();
        cy.location('pathname').should('eq', `${skillPageUrl}/new`);
        cy.getEntityCreateUpdateHeading('Skill');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', skillPageUrl);
      });
    });

    describe('with existing value', () => {
      beforeEach(() => {
        cy.authenticatedRequest({
          method: 'POST',
          url: '/api/skills',
          body: skillSample,
        }).then(({ body }) => {
          skill = body;

          cy.intercept(
            {
              method: 'GET',
              url: '/api/skills+(?*|)',
              times: 1,
            },
            {
              statusCode: 200,
              body: [skill],
            },
          ).as('entitiesRequestInternal');
        });

        cy.visit(skillPageUrl);

        cy.wait('@entitiesRequestInternal');
      });

      it('detail button click should load details Skill page', () => {
        cy.get(entityDetailsButtonSelector).first().click();
        cy.getEntityDetailsHeading('skill');
        cy.get(entityDetailsBackButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', skillPageUrl);
      });

      it('edit button click should load edit Skill page and go back', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Skill');
        cy.get(entityCreateSaveButtonSelector).should('exist');
        cy.get(entityCreateCancelButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', skillPageUrl);
      });

      it('edit button click should load edit Skill page and save', () => {
        cy.get(entityEditButtonSelector).first().click();
        cy.getEntityCreateUpdateHeading('Skill');
        cy.get(entityCreateSaveButtonSelector).click();
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', skillPageUrl);
      });

      it('last delete button click should delete instance of Skill', () => {
        cy.get(entityDeleteButtonSelector).last().click();
        cy.getEntityDeleteDialogHeading('skill').should('exist');
        cy.get(entityConfirmDeleteButtonSelector).click();
        cy.wait('@deleteEntityRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(204);
        });
        cy.wait('@entitiesRequest').then(({ response }) => {
          expect(response?.statusCode).to.equal(200);
        });
        cy.location('pathname').should('eq', skillPageUrl);

        skill = undefined;
      });
    });
  });

  describe('new Skill page', () => {
    beforeEach(() => {
      cy.visit(skillPageUrl);
      cy.get(entityCreateButtonSelector).click();
      cy.getEntityCreateUpdateHeading('Skill');
    });

    it('should create an instance of Skill', () => {
      cy.get(`[data-cy="name"]`).type('connaître commis de cuisine parler');
      cy.get(`[data-cy="name"]`).should('have.value', 'connaître commis de cuisine parler');

      cy.get(`[data-cy="description"]`).type('où à cause de hebdomadaire');
      cy.get(`[data-cy="description"]`).should('have.value', 'où à cause de hebdomadaire');

      cy.get(`[data-cy="category"]`).select('DEVOPS');

      cy.get(`[data-cy="icon"]`).type('innombrable broum lentement');
      cy.get(`[data-cy="icon"]`).should('have.value', 'innombrable broum lentement');

      cy.get(`[data-cy="displayOrder"]`).type('4436');
      cy.get(`[data-cy="displayOrder"]`).should('have.value', '4436');

      cy.get(`[data-cy="active"]`).should('not.be.checked');
      cy.get(`[data-cy="active"]`).click();
      cy.get(`[data-cy="active"]`).should('be.checked');

      cy.get(entityCreateSaveButtonSelector).click();

      cy.wait('@postEntityRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(201);
        skill = response.body;
      });
      cy.wait('@entitiesRequest').then(({ response }) => {
        expect(response?.statusCode).to.equal(200);
      });
      cy.location('pathname').should('eq', skillPageUrl);
    });
  });
});
