describe('ToDo-sovelluksen e2e-testit', () => {
  beforeEach(() => {
    // avaa sovelluksen ennen jokaista testiä
    cy.visit('http://localhost:5173/');
    // tyhjennetään localStorage ennen jokaista testiä
    cy.clearLocalStorage();
  });

  it('lisää tehtävän', () => {
    // täyttää lomakkeen
    cy.get('#topic').type('Testi 1');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description')
      .type('Testi 1 kuvaus')
      .should('have.value', 'Testi 1 kuvaus');
    // klikkaa tallenna-painiketta
    cy.get('#save-btn').click();
    // tarkistaa, että tehtävä näkyy listassa
    cy.wait(1000); // odottaa 1 sekunnin
    cy.get('#task-list').should('have.length', 1);
    cy.get('#task-list').should('contain', 'Testi 1');
    cy.wait(1000); // odottaa 1 sekunnin
  });

  it('varmistaa localStorage tallentamisen', () => {
    cy.get('#topic').type('Testi 1');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description')
      .type('Testi 1 kuvaus')
      .should('have.value', 'Testi 1 kuvaus');
    cy.get('#save-btn').click();
    cy.wait(1000);
    cy.get('#task-list').should('contain', 'Testi 1');
    cy.get('#task-list').should('have.length', 1);
    cy.wait(1000); // odottaa 1 sekunnin
    // refreshataan sivu ja tarkistetaan, että tehtävä on edelleen listassa
    cy.reload();
    cy.wait(1000); // odottaa 1 sekunnin
    cy.get('#task-list').should('have.length', 1);
    cy.get('#task-list').should('contain', 'Testi 1');
    cy.wait(1000); // odottaa 1 sekunnin
  });

  it('muokkaa tehtävää', () => {
    // täyttää lomakkeen
    cy.get('#topic').type('Testi 1');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description')
      .type('Testi 1 kuvaus')
      .should('have.value', 'Testi 1 kuvaus');
    cy.get('#save-btn').click();
    cy.wait(1000);
    cy.get('#task-list').should('contain', 'Testi 1');

    // painetaan muokkaa-painiketta
    cy.get('[data-action="edit"]').click();
    //muokataan otsikkoa ja kuvausta
    cy.get('#topic').clear().type('Testi 1 muokattu');
    cy.get('#description').clear().type('Testi 1 kuvaus muokattu');
    cy.get('#save-btn').click();
    cy.get('#task-list').should('contain', 'Testi 1 muokattu');
    cy.wait(1000); // odottaa 1 sekunnin
  });

  it('merkitsee tehtävän tehdyksi', () => {
    // täyttää lomakkeen
    cy.get('#topic').type('Testi 1');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description')
      .type('Testi 1 kuvaus')
      .should('have.value', 'Testi 1 kuvaus');
    cy.get('#save-btn').click();
    cy.wait(1000); // odottaa 1 sekunnin
    cy.get('#task-list').should('contain', 'Testi 1');
    cy.get('#task-list').should('not.have.class', 'done');
    cy.get('#task-list').should('contain', 'Testi 1');

    // painetaan Done-painiketta
    cy.wait(1000); // odottaa 1 sekunnin
    cy.contains('.task', 'Testi 1').get('[data-action="complete"]').click();
    cy.contains('.task', 'Testi 1').should('have.class', 'done');
    cy.wait(1000); // odottaa 1 sekunnin
  });

  it('poistaa tehtävän', () => {
    // täyttää lomakkeen
    cy.get('#topic').type('Testi 1');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description')
      .type('Testi 1 kuvaus')
      .should('have.value', 'Testi 1 kuvaus');
    // painetaan tallenna-painiketta
    cy.get('#save-btn').click();
    cy.wait(1000); // odottaa 1 sekunnin
    // painetaan poista-painiketta
    cy.contains('.task', 'Testi 1').get('[data-action="delete"]').click();
    cy.get('#task-list').should('not.contain', 'Testi 1');
    cy.wait(1000); // odottaa 1 sekunnin
  });

  it('suodattaa tehtäviä prioriteetin mukaan', () => {
    // luodaan kolme tehtävää eri prioriteeteilla
    cy.get('#topic').type('Testi 1');
    cy.get('#priority').select('low');
    cy.get('#status').select('todo');
    cy.get('#description')
      .type('Testi 1 kuvaus')
      .should('have.value', 'Testi 1 kuvaus');
    cy.get('#save-btn').click();
    ////////////////////////////////////////////////////////
    cy.wait(1000); // odottaa 1 sekunnin
    cy.get('#topic').clear().type('Testi 2');
    cy.get('#priority').select('medium');
    cy.get('#status').select('todo');
    cy.get('#description')
      .type('Testi 2 kuvaus')
      .should('have.value', 'Testi 2 kuvaus');
    cy.get('#save-btn').click();
    ////////////////////////////////////////////////////////
    cy.wait(1000);
    cy.get('#topic').clear().type('Testi 3');
    cy.get('#priority').select('high');
    cy.get('#status').select('todo');
    cy.get('#description')
      .type('Testi 3 kuvaus')
      .should('have.value', 'Testi 3 kuvaus');
    cy.get('#save-btn').click();
    ////////////////////////////////////////////////////////
    cy.wait(1000); // odottaa 1 sekunnin

    // suodatetaan medium-prioriteetin mukaan
    cy.get('.pill.medium').click();
    cy.get('#task-list').should('have.length', 1);
    cy.get('#task-list').should('contain', 'Testi 2');
    cy.wait(1000); // odottaa 1 sekunnin
    // suodatetaan high-prioriteetin mukaan
    cy.get('.pill.high').click();
    cy.get('#task-list').should('have.length', 1);
    cy.get('#task-list').should('contain', 'Testi 3');
    cy.wait(1000);
  });
});
