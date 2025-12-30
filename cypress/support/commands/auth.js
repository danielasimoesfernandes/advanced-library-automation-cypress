////// AUTHENTICATION //////

Cypress.Commands.add('registerUser', (body) => {
    return cy.request({
        method: 'POST',
        url: '/registro',
        body,
        failOnStatusCode: false, // to test errors (400, 401)
    });
})

Cypress.Commands.add('loginAdmin', () => {
    return cy.request({
        method: 'POST',
        url: '/login',
        body: {
            email: 'admin@biblioteca.com',
            senha: '123456'
        }
    ,
    failOnStatusCode: false, // to test errors (400, 401)
    });
});

Cypress.Commands.add('loginStudent', () => {
    return cy.request({
        method: 'POST',
        url: '/login',
        body: {
            email: 'aluna@teste.com',
            senha: '12345'
        }
    });
});

Cypress.Commands.add('loginEmployee', () => {
    return cy.request({
        method: 'POST',
        url: '/login',
        body: {
            email: 'func@biblio.com',
            senha: '12345'
        }
    });
});

Cypress.Commands.add('invalidLogin', () => {
    return cy.request({
        method: 'POST',
        url: '/login',
        body: {
            email: 'test@biblioteca.com',
            senha: 'invalidpassword'
        },
        failOnStatusCode: false,
    });
});