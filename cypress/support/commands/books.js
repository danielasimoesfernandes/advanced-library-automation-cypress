///// 2. BOOKS //////

Cypress.Commands.add('createBook', (bookData) => {
    return cy.request({
        method: 'POST',
        url: '/livros',
        bookData,
        failOnStatusCode: false
        })
    });

Cypress.Commands.add('createBookWithMissingFields', (bookData) => {
    return cy.request({
        method: 'POST',
        url: '/livros',
        bookData,
        failOnStatusCode: false
        })
    });

Cypress.Commands.add('getAllBooks', () => {
    return cy.request({
        method: 'GET',
        url: '/livros',
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getAvailableBooks', () => {
    return cy.request({
        method: 'GET',
        url: '/livros/disponiveis',
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getBookById', (bookId) => {
    return cy.request({
        method: 'GET',
        url: `/livros/${bookId}`,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('updateBook', (bookId, bookData) => {
    return cy.request({
        method: 'PUT',
        url: `/livros/${bookId}`,
        body: bookData,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deleteBook', (bookId) => {
    return cy.request({
        method: 'DELETE',
        url: `/livros/${bookId}`,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getRecentBooks', () => {
    return cy.request({
        method: 'GET',
        url: '/livros/recentes/ultimos',
        failOnStatusCode: false
    });
});

