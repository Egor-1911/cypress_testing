describe('Подача заявки на роль образовательной организации', () => {

    const auth_url = "https://dev.profteam.su/login";


    it('Успешная заявка', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();

        cy.get('.page-nav__role-block button').click();
        cy.get('div').contains('p', 'Я являюсь представителем образовательной организации').should('not.be.disabled').click();
        cy.get('div').contains('p', 'Создание нового личного кабинета ОУ').should('not.be.disabled').click();

        cy.get('input[placeholder="Название вашей организации"]').type("Перепелийная Гимназия");
        cy.get('input[placeholder="Адрес вашей организации"]').type("Улица Пи Диди 676767");
        cy.get('textarea[placeholder="Описание вашей организации"]').type("Ничего плохого только перепелийная программа обучения");
        cy.contains('button', 'Добавить').click();

        cy.log("Заявка подана успешно");
    });

    it('Пустые поля ввода', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();

        cy.get('.page-nav__role-block button').click();
        cy.get('div').contains('p', 'Я являюсь представителем образовательной организации').should('not.be.disabled').click();
        cy.get('div').contains('p', 'Создание нового личного кабинета ОУ').should('not.be.disabled').click();

        cy.contains('button', 'Добавить').should('be.disabled');

        cy.log("Пустые данные");
    });

})