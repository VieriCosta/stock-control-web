describe("Raw Materials Flow", () => {
  it("should create a new raw material", () => {
    cy.visit("/raw-materials");

    cy.contains("+ New Material").click();

    cy.get('input[placeholder="Code"]').type("WOOD01");
    cy.get('input[placeholder="Name"]').type("Wood");
    cy.get('input[placeholder="Stock"]').type("100");

    cy.contains("Create").click();

    cy.contains("Wood").should("exist");
  });
});