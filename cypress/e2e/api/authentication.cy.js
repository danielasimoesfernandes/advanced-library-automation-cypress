describe('Authentication - Registration', () => {

  it('CT-API-001 - Registration of a new Student user (Successful)', () => {

    const body = {
      nome: 'Daniela Fernandes',
      email: `daniela.fernandes${Date.now()}@teste.com`,
      senha: 'senha123'
    }

    cy.registerUser(body).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body.mensagem).to.eq('Usuário criado com sucesso');
      expect(response.body).to.have.property('usuario');

      const user = response.body.usuario;
      expect(user.id).to.be.a('number');
      expect(user.nome).to.eq(body.nome);
      expect(user.tipo).to.eq(1);
      expect(user).to.not.have.property('senha');
    });
  });

  it('CT-API-002 - Registration with Duplicate Email (Failure)', () => {

  const body = {
    nome: 'João Santos',
    email: 'admin@biblioteca.com',
    senha: 'senha456'
  };

  cy.registerUser(body).then((response) => {
    expect(response.status).to.eq(400);
    expect(response.body.mensagem).to.eq('Email já cadastrado');

    cy.log(response.body.mensagem);
  });
});
});


describe('Authentication - Login', () => {

  it('CT-API-003 - Login with Valid Credentials (Admin)', () => {

    cy.loginAdmin().then((response) => {
       expect(response.status).to.eq(200)
      expect(response.duration).to.be.lessThan(2000)
      expect(response.body).to.have.property('mensagem', 'Login realizado com sucesso')
      expect(response.body).to.have.property('usuario')

      expect(response.body.usuario).to.have.property('tipo', 3)
      expect(response.body.usuario).to.not.have.property('senha')

      cy.log(JSON.stringify(response.body))
    })
  })

  it('CT-API-004 - Login with Invalid Credentials (Failure)', () => {

    cy.invalidLogin().then((response) => {
      expect(response.status).to.eq(401)
      expect(response.body).to.have.property('mensagem', 'Email ou senha incorretos')

      cy.log(JSON.stringify(response.body));
    });
    });


  });