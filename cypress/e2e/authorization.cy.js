describe('Авторизация', () => {

    const auth_url = "https://dev.profteam.su/login";

    it('Успешная авторизация', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();
        cy.log("Авторизация пройдена успешно");
    });


    it('Неверные данные', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("sfhisefhuseilfhsef");
        cy.get('input[type="password"]').type("adsefiosehfjopasef");
        cy.contains('button', 'Войти').click();
        cy.contains('Неверный логин или пароль, попробуйте заново.').should('be.visible');
        cy.log("Введены неверные данные");
    });

    it('Пустые поля ввода', () => {
        cy.visit(auth_url);
        cy.contains('button', 'Войти').should('be.disabled');
        cy.get('input[type="text"]').focus().blur();
        cy.get('input[type="password"]').focus().blur();
        cy.log("Поля ввода пустые");
    })
})