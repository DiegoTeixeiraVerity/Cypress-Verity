const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // nada necessário aqui por enquanto
    },
    specPattern: 'cypress/e2e/**/*.cy.js',
    baseUrl: 'https://serverest.dev/usuarios/'
  },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports/mochawesome',
    overwrite: false,
    html: true,
    json: true,
    charts: true,
    reportTitle: 'Relatório de Testes Cypress - Serverest API'
  }
});