describe("Auth: generic sign-in errors", () => {
  // data, preconditions
  const credentials = {
    email: '[data-test="email"]',
    password: '[data-test="password"]',
    submit: '[data-test="submit"]',
    error: '[data-test="auth-error"]',
  }

  // data, preconditions
  const user = {
    unknownEmail: Cypress.env("AUTH_UNKNOWN_EMAIL"),
    wrongPassword: Cypress.env("AUTH_WRONG_PASSWORD"),
  }

  it("does not leak account existence on failed sign-in", () => {
    // preconditions
    cy.visit("/sign-in")

    // actions
    cy.get(credentials.email).clear().type(user.unknownEmail)
    cy.get(credentials.password).clear().type(user.wrongPassword, { log: false })
    cy.get(credentials.submit).click()

    // assertions
    cy.get(credentials.error).should("be.visible")

    cy.contains(/user not found|email not found|no such user/i).should("not.exist")
    cy.get(credentials.error)
        .invoke("text")
        .should("match", /unable to sign in|try again|invalid/i)
  })
})