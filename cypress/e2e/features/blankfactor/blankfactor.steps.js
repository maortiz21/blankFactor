import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given(/^User opens BlankFactor website$/, () => {
    cy.visit("http://blankfactor.com");
    cy.get('.bg-blue-transparent .logo').should('be.visible');
});

When(/^User navigates to "([^"]+)" menu item$/, (sectionName) => {
    const section = sectionName.toLowerCase();
    cy.get(`.${section}-mega-menu-wrap`).click();
    cy.get('.heading').first().should('contain.text', sectionName);
});

When(/^User opens "([^"]+)" section$/, (sectionName) => {
    cy.get('.section-row .heading').contains(sectionName).siblings('.btn-wrap')
        .scrollIntoView().should('be.visible').children().click();
    cy.get('.section-title').first().invoke('text').then(elText => {
        expect(elText.toLowerCase()).to.eq(sectionName.toLowerCase());
    })
});

When(/^User hover over "([^"]+)" tile$/, (tile) => {
    cy.get('.card-wrapper').contains(tile).closest('.flip-card-front').scrollIntoView().should('be.visible').realHover();
});

Then(/^User copies the text displayed$/, () => {
    cy.get('.flip-card-back').filter(':visible').invoke('text').then(elText => {
        cy.log(elText);
        console.log(elText);
    });
});

When(/^User clicks the "([^"]+)" link$/, (linkText) => {
    cy.get('.footer__header > a').should('be.visible').contains(linkText).click();
});

Then(/^The URL should be "([^"]+)"$/, (url) => {
cy.url().should('eq', url);
});

Then(/^The title page should be "([^"]+)"$/, (title) => {
    cy.title().should('eq', title).then((elText) => {
        cy.log(elText);
        console.log(elText);
    });
});
