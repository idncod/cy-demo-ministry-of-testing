describe("Auth: session expiry boundary", () => {
  it("protects /dashboard and redirects to /sign-in when session is missing", () => {
    // preconditions
    cy.viewport(1280, 720)

    cy.clearCookies()
    cy.clearLocalStorage()

    // actions
    cy.setCookie("demo_session", "1")
    cy.visit("/dashboard")
    // assertions
    cy.get('[data-test="dashboard-title"]').should("be.visible")

    // actions
    cy.clearCookies()
    cy.clearLocalStorage()

    cy.visit("/dashboard")
    // assertions
    cy.location("pathname").should("include", "/sign-in")
    cy.get('[data-test="email"]').should("be.visible")
    cy.get('[data-test="dashboard-title"]').should("not.exist")
  })
})