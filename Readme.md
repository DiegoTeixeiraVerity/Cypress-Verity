
# 📘 Documentação de Testes Automatizados com Cypress do Serverest

Este projeto contém testes automatizados para a API RESTful do ServeRest, garantindo a validação das operações de usuários. Os testes foram implementados utilizando Cypress, com faker.js para geração dinâmica de dados, e relatório gerado com Mochawesome.

---

## 📦 Dependências

- Node 22.14.0  
- Cypress 14.2.0  
- npm ou yarn  
- Faker.js  
- Mochawesome 7.1.3  
- mochawesome-merge  
- mochawesome-report-generator  

---

## 🚀 Passos para execução

1. Clone o repositório:
   ```bash
   git clone ""
   ```

2. Entre no diretório do projeto:
   ```bash
   cd Cypress-Verity
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

---

## 📁 Estrutura do Projeto

- `cypress/`: Contém os arquivos de testes e suporte do Cypress.
- `cypress/e2e/`: Testes organizados por cenários positivos e negativos.
- `cypress/fixtures/`: Dados estáticos e mocks utilizados nos testes.
- `cypress/support/`: Comandos personalizados e configurações globais.
- `cypress/reports/`: Relatórios gerados pelo Mochawesome.

---

## ✅ Casos de Testes Positivos

### CT01 - Retorna uma lista de todos os usuários
- **Objetivo**: Verificar se a API retorna corretamente todos os usuários.
- **Entrada**: Requisição `GET /usuarios`.
- **Saída Esperada**: Status 200 e propriedades `quantidade` e `usuarios`.

### CT02 - Retorna os detalhes de um usuário específico
- **Objetivo**: Validar a resposta da API ao buscar um usuário por ID.
- **Entrada**: Requisição `GET /usuarios/:id`.
- **Saída Esperada**: Status 200 e propriedades `nome`, `email`, `password`, `administrador` e `_id`.

### CT03 - Atualiza as informações do usuário criado
- **Objetivo**: Validar a atualização dos dados de um usuário.
- **Entrada**: Requisição `PUT /usuarios/:id` com dados válidos.
- **Saída Esperada**: Status 200 e mensagem `'Registro alterado com sucesso'`.

### CT04 - Exclui o usuário criado
- **Objetivo**: Verificar a exclusão correta de um usuário.
- **Entrada**: Requisição `DELETE /usuarios/:id`.
- **Saída Esperada**: Status 200 e confirmação da exclusão.

---

## ❌ Casos de Testes Negativos

### CT05 - Criar usuário com e-mail já cadastrado
- **Objetivo**: Verificar tratamento de e-mail duplicado.
- **Entrada**: E-mail já existente (`Diego@QA.com.br`).
- **Saída Esperada**: Status 400 e mensagem `"Este email já está sendo usado"`.

### CT06 - Buscar usuário com ID inválido
- **Objetivo**: Validar retorno ao buscar um ID inexistente.
- **Entrada**: ID inválido (`testeDiego`).
- **Saída Esperada**: Status 400 e mensagem `"Usuário não encontrado"`.

### CT07 - Atualizar usuário sem ID na URL
- **Objetivo**: Verificar erro ao tentar atualizar sem especificar o ID.
- **Entrada**: Requisição `PUT /usuarios/` (sem ID).
- **Saída Esperada**: Status 405 e erro de método não permitido.

### CT08 - Excluir usuário inexistente
- **Objetivo**: Validar resposta ao tentar excluir um usuário inválido.
- **Entrada**: ID inválido (`Diego123`).
- **Saída Esperada**: Status 200 e mensagem `"Nenhum registro excluído"`.

### CT09 - Criar usuário com campo obrigatório ausente
- **Objetivo**: Verificar se a API retorna erro ao omitir campos obrigatórios.
- **Entrada**: Requisição sem campo `email`.
- **Saída Esperada**: Status 400 e mensagem `"email é obrigatório"`.

---

## 🧪 Execução dos Testes

- Para executar os testes em modo headless:
  ```bash
  npx cypress run
  ```

- Para executar os testes com a interface interativa:
  ```bash
  npx cypress open
  ```

---

## 📊 Relatório com Mochawesome

Após a execução com `npx cypress run`, os relatórios serão gerados em:

```
cypress/reports/mochawesome/
```

### Para juntar todos os arquivos JSON e gerar um relatório final:

```bash
npx mochawesome-merge cypress/reports/mochawesome/*.json | npx mochawesome-report-generator --reportDir cypress/reports/final-report --reportTitle "Resumo Final dos Testes"
```

---

## 🛠️ Scripts no `package.json`

Você pode adicionar os scripts abaixo para facilitar:

```json
"scripts": {
  "test": "cypress run",
  "report": "npx mochawesome-merge cypress/reports/mochawesome/*.json | npx mochawesome-report-generator --reportDir cypress/reports/final-report --reportTitle 'Resumo Final dos Testes'"
}
```
---

## 🔁 CI/CD com GitHub Actions

Este projeto utiliza GitHub Actions para execução automática dos testes. A configuração está no arquivo:

```
.github/workflows/cypress.yml
```