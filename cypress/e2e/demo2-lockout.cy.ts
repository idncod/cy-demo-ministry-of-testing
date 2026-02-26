describe("Auth: rate limiting / lockout UX", () => {
  // data, preconditions
  const credentials = {
    email: '[data-test="email"]',
    password: '[data-test="password"]',
    submit: '[data-test="submit"]',
    error: '[data-test="auth-error"]',
  }

  // data, preconditions
  const user = {
    email: Cypress.env("AUTH_DEMO_EMAIL"),
    wrongPassword: Cypress.env("AUTH_WRONG_PASSWORD"),
  }

  it("shows a safe message when rate limited after repeated attempts", () => {
    // preconditions
    cy.visit("/sign-in")

    // actions
    for (let i = 0; i < 5; i++) {
      cy.get(credentials.email).clear().type(user.email)
      cy.get(credentials.password).clear().type(user.wrongPassword, { log: false })
      cy.get(credentials.submit).click()
      // assertions
      cy.get(credentials.error).should("be.visible")
    }

    cy.get(credentials.error)
        .invoke("text")
        .should("match", /too many attempts|try again later|rate limit/i)
  })
})