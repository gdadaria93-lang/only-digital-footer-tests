describe('Проверка футера на сайте only.digital', () => {
  const baseUrl = 'https://only.digital/';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('Должен отображаться футер', () => {
    cy.get('.Footer_grid__lfZ34', { timeout: 10000 }).should('be.visible');
  });

  it('Футер содержит email', () => {
    cy.get('.Footer_grid__lfZ34', { timeout: 10000 })
      .contains('hello@only.digital')
      .should('exist')
      .should('be.visible');
  });

  it('Футер содержит правильный номер телефона', () => {
    cy.get('.Footer_grid__lfZ34', { timeout: 10000 })
      .contains('+7 (495) 740 99 79')
      .should('exist')
      .should('be.visible');
  });

  it('Футер содержит Telegram', () => {
    cy.get('.Footer_grid__lfZ34', { timeout: 10000 })
      .contains('@onlydigitalagency')
      .should('exist')
      .should('be.visible');
  });
});
