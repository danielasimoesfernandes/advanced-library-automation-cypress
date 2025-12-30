import { createBookTest } from "../../support/factories/bookFactory";
import { registerTestUser } from "../../support/factories/userFactory";

describe('Books - Listing & Searching', () => {

    it('CT-API-005 - List all books', () => {
        cy.getAllBooks().then((response) => {
            expect(response.status).to.eq(200);
            // Validate response is an array
            expect(response.body).to.be.an('array');

            const bookList = response.body;

            // Validate fields for each book 
            bookList.forEach((book) => {
                expect(book).to.have.property('id');
                expect(book).to.have.property('nome');
                expect(book).to.have.property('autor');
                expect(book).to.have.property('paginas');
                expect(book).to.have.property('descricao');
                expect(book).to.have.property('imagemUrl');
                expect(book).to.have.property('dataCadastro');
                expect(book).to.have.property('estoque');
                expect(book).to.have.property('preco');

                // Validate format of pages field 
                expect(book.paginas).to.be.a('number');
                expect(book.paginas).to.be.greaterThan(0);

                // Validate dataCadastro format
                expect(book.dataCadastro).to.be.a('string');
                expect(Date.parse(book.dataCadastro)).to.not.be.NaN;
            });

            cy.log('BOOKS: ' + JSON.stringify(response.body));
        });
    });

     it('CT-API-006 - List all available books', () => {
        cy.getAvailableBooks().then((response) => {
            expect(response.status).to.eq(200);
            // Validate response is an array
            expect(response.body).to.be.an('array');

            const bookList = response.body;

            // Validate fields for each book 
            bookList.forEach((book) => {
                expect(book).to.have.property('estoque');
                expect(book.estoque).to.be.a('number');
                expect(book.estoque).to.be.greaterThan(0);
                expect(book).to.have.property('disponivel');
                expect(book.disponivel).to.be.true;
            });

            cy.log('BOOKS: ' + JSON.stringify(response.body));
        });
    });
});