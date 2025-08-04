import { describe } from "mocha";
import { faker } from '@faker-js/faker';

describe('Testes de Usuários com Serverest API', () => {

    let loginData;
    let token;

    beforeEach(() => {
        cy.creatUser(loginData).then((tokenId) => {
            token = tokenId;
        });
    });

    /* ----------- Testes Positivos ----------- */

    it('Cenário 01 - Deve retornar a lista completa de usuários', () => {
        cy.request({
            method: 'GET',
            url: Cypress.config('baseUrl'),
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(200);
            expect(mensagem).to.have.property('quantidade');
            expect(mensagem).to.have.property('usuarios');
        });
    });

    it('Cenário 02 - Deve retornar os dados de um usuário específico', () => {
        cy.request({
            method: 'GET',
            url: `${Cypress.config('baseUrl')}${token}`,
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(200);
            expect(mensagem).to.have.property('nome');
            expect(mensagem).to.have.property('email');
            expect(mensagem).to.have.property('password');
            expect(mensagem).to.have.property('administrador');
            expect(mensagem).to.have.property('_id');
        });
    });

    it('Cenário 03 - Deve atualizar os dados do usuário recém-criado', () => {
        cy.request({
            method: 'PUT',
            url: `${Cypress.config('baseUrl')}${token}`,
            headers: {
                'Content-Type': 'application/json',
            },
            body: {
                nome: "Diego da Silva",
                email: faker.internet.email(),
                password: "teste123",
                administrador: "true"
            }
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(200);
            expect(mensagem).to.have.property('message', 'Registro alterado com sucesso');
        });
    });

    it('Cenário 04 - Deve excluir o usuário criado anteriormente', () => {
        cy.request({
            method: 'DELETE',
            url: `${Cypress.config('baseUrl')}${token}`,
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((response) => {
            expect(response.status).to.eq(200);
        });
    });

    /* ----------- Testes Negativos ----------- */

    it('Cenário 05 - Não deve permitir criação de usuário com e-mail já utilizado', () => {
        cy.request({
            method: 'POST',
            url: Cypress.config('baseUrl'),
            headers: {
                'Content-Type': 'application/json',
            },
            failOnStatusCode: false,
            body: {
                nome: faker.internet.userName(),
                email: 'beltrano@qa.com.br',
                password: 'teste',
                administrador: 'true',
            },
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(400);
            expect(mensagem).to.have.property('message', "Este email já está sendo usado");
        });
    });

    it('Cenário 06 - Não deve retornar dados para ID de usuário inválido', () => {
        cy.request({
            method: 'GET',
            url: `${Cypress.config('baseUrl')}0uxuPY0cbmQhpEz6`,
            headers: {
                'Content-Type': 'application/json',
            },
            failOnStatusCode: false,
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(400);
            expect(mensagem).to.have.property('message', "Usuário não encontrado");
        });
    });

    it('Cenário 07 - Não deve permitir atualização de usuário sem ID especificado', () => {
        cy.request({
            method: 'PUT',
            url: Cypress.config('baseUrl'),
            headers: {
                'Content-Type': 'application/json',
            },
            failOnStatusCode: false,
            body: {
                nome: "Diego Oliveira",
                email: faker.internet.email(),
                password: "testex123",
                administrador: "true"
            }
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(405);
            expect(mensagem).to.have.property(
                'message',
                "Não é possível realizar PUT em /usuarios/. Acesse https://serverest.dev para ver as rotas disponíveis e como utilizá-las."
            );
        });
    });

    it('Cenário 08 - Não deve permitir exclusão de usuário inexistente', () => {
        cy.request({
            method: 'DELETE',
            url: `${Cypress.config('baseUrl')}123adasdwq`,
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(200);
            expect(mensagem).to.have.property('message', "Nenhum registro excluído");
        });
    });

    it('Cenário 09 - Deve exibir erro ao tentar criar usuário sem e-mail', () => {
        cy.request({
            method: 'POST',
            url: Cypress.config('baseUrl'),
            headers: {
                'Content-Type': 'application/json',
            },
            failOnStatusCode: false,
            body: {
                nome: faker.internet.userName(),
                password: 'teste',
                administrador: 'true',
            },
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(400);
            expect(mensagem).to.have.property('email', "email é obrigatório");
        });
    });

    it('Cenário 10  - Não deve permitir criação de usuário com nome vazio', () => {
        cy.request({
            method: 'POST',
            url: Cypress.config('baseUrl'),
            headers: {
                'Content-Type': 'application/json',
            },
            failOnStatusCode: false,
            body: {
                nome: "",
                email: faker.internet.email(),
                password: "abc123",
                administrador: "false"
            },
        }).then((response) => {
            const mensagem = response.body;

            expect(response.status).to.eq(400);
            expect(mensagem).to.have.property('nome');
        });
    });
});
