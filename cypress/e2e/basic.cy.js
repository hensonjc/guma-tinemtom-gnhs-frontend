/// <reference types="Cypress" />

describe("test the login", () => {

    it("will properly display the login screen", () => {

        cy.visit("localhost:3000");
        cy.contains("Guma Tinemtom");
        cy.contains("Enter your credentials.");
        cy.contains("Version:");
        cy.title().should("eq", "GNHS Surveys App");

    });

    it("will fail to login", () => {

        cy.visit("localhost:3000");
        cy.get("#email").type("test@root.com");
        cy.get("#password").type("test123!");
        cy.contains("Log In").click();
        cy.contains("Invalid Credentials.");

    });

    it("will succeed to login", () => {

        cy.visit("localhost:3000");
        cy.get("#email").type("test@root.com");
        cy.get("#password").type("test123!!!");
        cy.contains("Log In").click();
        cy.contains("Overview");
        cy.contains("Today's Scheduled Households");
        cy.url().should("include", "/dashboard");

    });

});

describe("test the user settings", () => {

    beforeEach(() => {

        cy.session("user", () => {

            cy.visit("localhost:3000");
            cy.get("#email").type("test@root.com");
            cy.get("#password").type("test123!!!");
            cy.contains("Log In").click();
            cy.url().should("include", "/dashboard");
    
        });

        cy.visit("localhost:3000/dashboard");

    });

    it("will properly display the user settings", () => {

        cy.get("[aria-label='menu']").click();
        cy.contains("User Settings").click();
        cy.url().should("include", "/dashboard/me");
        cy.contains("Me");
        cy.get("#email");
        cy.get("#password");
        cy.get("#username");
        cy.get("#confirmPassword");
        cy.contains("Enable Two Factor Authentication");
        cy.get("[type='submit']").should("not.have.attr", "disabled");

    });

    it("will disable submit button if passwords are a mismatch", () => {

        cy.visit("localhost:3000/dashboard/me");
        cy.get("#password").type("test123!!!");
        cy.get("#confirmPassword").type("test123!!!!!");
        cy.get("[type='submit']").should("have.attr", "disabled");

    });

    it("will accept the password change if they are the same", () => {

        cy.visit("localhost:3000/dashboard/me");
        cy.get("#password").type("test123!!!");
        cy.get("#confirmPassword").type("test123!!!");
        cy.get("[type='submit']").as("submitBtn").click();
        cy.contains("Your changes have been submitted.");

    });

});

describe("test the household and surveyee management.", () => {

    beforeEach(() => {

        cy.session("user", () => {

            cy.visit("localhost:3000");
            cy.get("#email").type("test@root.com");
            cy.get("#password").type("test123!!!");
            cy.contains("Log In").click();
            cy.url().should("include", "/dashboard");
    
        });

        cy.visit("localhost:3000/dashboard");

    });

    it("will display the households page", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/households']").click();
        cy.url().should("include", "/dashboard/households");

    });

    it("will display the surveyees page", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/surveyees']").click();
        cy.url().should("include", "/dashboard/surveyees");

    });

    it("will display the accounts page", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/accounts']").click();
        cy.url().should("include", "/dashboard/accounts");  

    });

    it("will create a new adult surveyee", () => {

        cy.get("button[aria-label='New Surveyee']", { force: true }).click({ force: true });
        cy.get("#firstName").type("Test");
        cy.get("#lastName").type("Testington");
        cy.get("#age").type(18);
        cy.get("#race").type("Asian");
        cy.get("#sex").click();
        cy.get("[data-value='F']").click();
        cy.get("[type='submit']").click();
        cy.contains("Created Surveyee with ID:");

    });

    it("will create a new child surveyee", () => {

        cy.get("button[aria-label='New Surveyee']", { force: true }).click({ force: true });
        cy.get("#firstName").type("Bob");
        cy.get("#lastName").type("Jameson");
        cy.get("#age").type(5);
        cy.get("#race").type("Asian");
        cy.get("#sex").click();
        cy.get("[data-value='M']").click();
        cy.get("[type='submit']").click();
        cy.contains("Created Surveyee with ID:");

    });

    it("check if both child surveyees are there.", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/surveyees']").click();
        cy.get(".MuiTypography-root").contains("Test");
        cy.get(".MuiTypography-root").contains("Bob");
        cy.get(".MuiTypography-root").contains("Testington");
        cy.get(".MuiTypography-root").contains("Jameson");
        
    });

    it("will create a new household", () => {

        cy.get("button[aria-label='New Household']", { force: true }).click({ force: true });
        cy.get("#householdName").type("Test House");
        cy.get("#householdAddress").type("123 Test St");
        cy.get("#householdTown").type("Testville");
        cy.get("#householdAdultSurveyee").type("660e125774695ca2a4ffacbe");
        cy.get("#householdChildSurveyee").type("660e125774695ca2a4ffacbe");
        cy.get("#householdScheduledDate").type("2022-12-31");
        cy.get("[type='submit']").click();
        cy.contains("Created Household with ID:");

    }); 

    it("will check if the household is there", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/households']").click();
        cy.get(".MuiTypography-root").contains("Test House");

    });

    it("will delete the household", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/households']").click();
        cy.get(".MuiTypography-root").contains("Test House").click();
        cy.contains("Delete").click();
        cy.contains("Confirmation of Deletion");
        cy.contains("Yes").click();

    });

    it("will delete the surveyees", () => {

        cy.get("[aria-label='menu']").click();
        cy.get("a[href='/dashboard/surveyees']").click();
        cy.get(".MuiTypography-root").contains("Testington").click();
        cy.contains("Delete").click();
        cy.contains("Confirmation of Deletion");
        cy.contains("Yes").click();
        cy.get(".MuiTypography-root").contains("Jameson").click();
        cy.contains("Delete").click();
        cy.contains("Confirmation of Deletion");
        cy.contains("Yes").click();

    });



});

describe("test the survey questions", () => {


});



