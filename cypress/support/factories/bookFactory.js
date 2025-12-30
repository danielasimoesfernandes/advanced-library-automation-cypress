// cypress/support/factories/bookFactory.js

export const createBookTest = () => {
    const randomTitle = () => {
        const adjectives = ['Mystic', 'Hidden', 'Ancient', 'Magic', 'Lost', 'Secret', 'Silent',
                'Crazy', 'Enchanted', 'Dark', 'Brilliant', 'Forgotten', 'Infinite',
                'Golden', 'Shadowy', 'Wild', 'Epic', 'Radiant', 'Stormy', 'Cursed'];
        const nouns = ['Dragon', 'Forest', 'Castle', 'Kingdom', 'Book', 'Mystery', 'Planet',
                'Universe', 'Quest', 'Legend', 'River', 'Tower', 'Shadow', 'Star',
                'Maze', 'Throne', 'Knight', 'Guardian', 'Phoenix', 'Labyrinth'];
        const number = Math.floor(Math.random() * 99) + 1;
        return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]} ${number}`;
    };

    const randomAuthor = () => {
        const firstNames = ['Alice', 'Bob', 'Carlos', 'Dani', 'Eva', 'Felipe', 'Gina', 'Hugo',
                'Isabel', 'João', 'Luna', 'Miguel', 'Nina', 'Oscar', 'Paula', 'Quentin',
                'Rafael', 'Sofia', 'Thiago', 'Valentina'];
        const lastNames = ['Smith', 'Johnson', 'Oliveira', 'Costa', 'Santos', 'Martins', 'Ferreira',
                'Gomes', 'Rodriguez', 'Lopez', 'Silva', 'Pereira', 'Almeida', 'Ribeiro',
                'Moura', 'Carvalho', 'Dias', 'Nunes', 'Teixeira', 'Castro'];
        return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    };

    const bookData = {
        nome: randomTitle(),
        autor: randomAuthor(),
        paginas: Math.floor(Math.random() * 500) + 100,
        descricao: 'A random tale for automated testing fun.',
        imagemUrl: `https://picsum.photos/seed/${Math.floor(Math.random() * 1000)}/200/300`,
        estoque: Math.floor(Math.random() * 10) + 1,
        preco: parseFloat((Math.random() * 100).toFixed(2)) // Convertido para número
    };

    // Retorna o comando do Cypress
    return cy.request({
        method: 'POST',
        url: '/livros',
        body: bookData,
        failOnStatusCode: false
    }).then((response) => {
        return {
            response,
            bookData
        };
    });
};