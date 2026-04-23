describe('Регистрация', () => {

    const registration_url = "https://dev.profteam.su/registration";




    it('Успешная регистрация', () => {
        cy.visit(registration_url);
        cy.get('input[placeholder="Латинские символы"]').type("loginalexandr");
        cy.get('input[type="email"]').type("loginalexandr@wadaiwd.com");
        cy.get('input[type="password"]').first().type("Alexand123");
        cy.get('input[type="password"]').last().type("Alexand123");
        cy.contains('button', 'Далее').click();

        cy.get('input[placeholder="Иванов"]').type("Александров");
        cy.get('input[placeholder="Иван"]').type("Александр");
        cy.contains('button', 'Создать аккаунт').click();

        cy.log("Регистрация пройдена успешно");
    });

    it('Пароли не совпадают', () => {
        cy.visit(registration_url);
        cy.get('input[placeholder="Латинские символы"]').type("login");
        cy.get('input[type="email"]').type("alexand@email.com");
        cy.get('input[type="password"]').first().type("Alexand123");
        cy.get('input[type="password"]').last().type("Alexand123123");

        cy.contains('button', 'Далее').should('be.disabled');
        cy.contains('Пароли не совпадают').should('be.visible');


        cy.log("Пароли не совпадают");
    });


    it('Неверный тип пароля', () => {
        cy.visit(registration_url);
        cy.get('input[placeholder="Латинские символы"]').type("login");
        cy.get('input[type="email"]').type("alexand@email.com");
        cy.get('input[type="password"]').first().type("alexand");
        cy.get('input[type="password"]').last().type("alexand");

        cy.contains('button', 'Далее').should('be.disabled');
        cy.contains('Обязательное поле, мин 6 символов, должен содержать буквы в верхнем и нижнем регистре, минимум 1 цифру, не содержать пробелы').should('be.visible');


        cy.log("Неверный тип пароля");
    });

    it('Обязательные поля пусты', () => {
        cy.visit(registration_url);
        cy.contains('button', 'Далее').should('be.disabled');

        cy.get('input[type="email"]').focus().blur();
        cy.get('input[type="password"]').first().focus().blur();
        cy.get('input[type="password"]').last().focus().blur();

        cy.log("Обязательные поля пусты");
    });


    it('Неверный формат почты', () => {
        cy.visit(registration_url);
        cy.get('input[placeholder="Латинские символы"]').type("login");
        cy.get('input[type="email"]').type("alexandrrrrrrrrrrr");
        cy.get('input[type="password"]').first().type("Alexandr123");
        cy.get('input[type="password"]').last().type("Alexandr123");

        cy.contains('button', 'Далее').should('be.disabled');
        cy.contains('Обязательное поле, некорректная почта').should('be.visible');


        cy.log("Неверный формат почты");
    });


    it('Неверный формат логина', () => {
        cy.visit(registration_url);
        cy.get('input[placeholder="Латинские символы"]').type("ASDASDASD123");
        cy.get('input[type="email"]').type("alexandr@email.com");
        cy.get('input[type="password"]').first().type("Alexandr123");
        cy.get('input[type="password"]').last().type("Alexandr123");

        cy.contains('button', 'Далее').should('be.disabled');
        cy.contains('Обязательное поле, символы латиницы, не содержит пробелы').should('be.visible');


        cy.log("Неверный формат логина");
    });



})