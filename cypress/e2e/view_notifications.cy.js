describe('Просмотр уведомлений', () => {

    const auth_url = "https://dev.profteam.su/login";

    it('Просмотр уведомлений', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();

        cy.get('div[class="header-container__desktop"]').click();

        cy.log("Уведомления просмотрены");
    });
})