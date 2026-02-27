describe("Production Plan", () => {
  it("should load production plan", () => {
    cy.visit("/production-plan");

    cy.contains("Load Plan").click();

    cy.contains("Total Estimated Revenue").should("exist");
  });
});