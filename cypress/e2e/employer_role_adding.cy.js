describe('Подача заявки на роль работодателя', () => {

    const auth_url = "https://dev.profteam.su/login";


    it('Успешная заявка', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();

        cy.get('.page-nav__role-block button').click();
        cy.get('div').contains('p', 'Я являюсь представителем коммерческой организации').should('not.be.disabled').click();
        cy.get('div').contains('p', 'Создание нового личного кабинета работодателя').should('not.be.disabled').click();

        cy.get('input[placeholder="Название вашей организации"]').type("Координационный центр");
        cy.get('input[placeholder="Адрес вашей организации"]').type("Васи Пупкина 67");
        cy.get('textarea[placeholder="Описание вашей организации"]').type("Это упражнени на координацию. Запястье развиваем галеностоп приводим в движение");
        cy.contains('button', 'Добавить').click();

        cy.log("Заявка подаан успешно");
    });

    it('Пустые поля ввода', () => {
        cy.visit(auth_url);
        cy.get('input[type="text"]').type("egor");
        cy.get('input[type="password"]').type("Egormyrt21");
        cy.contains('button', 'Войти').click();

        cy.get('.page-nav__role-block button').click();
        cy.get('div').contains('p', 'Я являюсь представителем коммерческой организации').should('not.be.disabled').click();
        cy.get('div').contains('p', 'Создание нового личного кабинета работодателя').should('not.be.disabled').click();

        cy.contains('button', 'Добавить').should('be.disabled');

        cy.log("Пустые данные");
    });

})