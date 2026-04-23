describe('Добавление роли студента', () => {

    const auth_url = "https://dev.profteam.su/login";

    it('Успешное добавление роли', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();

        cy.get('.page-nav__role-block button').click();
        cy.get('div').contains('p', 'Я являюсь представителем коммерческой организации').should('not.be.disabled').click();
        cy.get('div').contains('p', 'Создание нового личного кабинета работодателя').should('not.be.disabled').click();

        cy.log("роль студента успешно добавлена");
    });
})