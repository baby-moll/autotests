describe('Любимая домашка',function () {

   it("Ввести правильный логин", function() {
        cy.visit('https://login.qa.studio/'); //Вход на сайт
        cy.get('#mail').type('german@dolnikov.ru'); //Ввод верного логина
        cy.get('#pass').type('qa_one_love1'); //Ввод верного пароля
        cy.get('#loginButton').click(); //Нажали кнопку войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверка что видим текст
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверка что крестик виден пользователю
    })
 
   
   it('Восстановление пароля', function () {
   	   cy.visit('https://login.qa.studio/'); //Вход на сайт
   	   cy.get('#forgotEmailButton').click();//Нажали кнопку сброса пароля
   	   cy.get('#mailForgot').type('qwerty1213@mail.com');//ввели email
   	   cy.get('#restoreEmailButton').click();//Нажали кнопку отправки кода
   	   cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');//Сверили надпись
   	   cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Проверка что крестик виден пользователю
   	})

    it('Ввод неверного пароля', function () {
    	cy.visit('https://login.qa.studio/'); //Вход на сайт
    	cy.get('#mail').type('german@dolnikov.ru');//Ввод верного логина
    	cy.get('#pass').type('qa_one_love'); //Ввод НЕверного пароля
    	cy.get('#loginButton').click();
    	cy.get('#messageHeader').contains('Такого логина или пароля нет')
    	cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Проверка что крестик виден пользователю
})
    
    it('Ввод неверного логина', function () {
    	cy.visit('https://login.qa.studio/'); //Вход на сайт
    	cy.get('#mail').type('derman@dolnikov.ru');//Ввод НЕверного логина
    	cy.get('#pass').type('qa_one_love1'); //Ввод верного пароля
    	cy.get('#loginButton').click();
    	cy.get('#messageHeader').contains('Такого логина или пароля нет')
    	cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Проверка что крестик виден пользователю
})
    it('Ошибка валидации', function () {
    	cy.visit('https://login.qa.studio/'); //Вход на сайт
    	cy.get('#mail').type('germandolnikov.ru');//Ввод логина без @
    	cy.get('#pass').type('qa_one_love1'); //Ввод верного пароля
    	cy.get('#loginButton').click();
    	cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
    	
})


   it("Приведение к строчным буквам", function() {
        cy.visit('https://login.qa.studio/'); //Вход на сайт
        cy.get('#mail').type('GerMan@Dolnikov.ru'); //Ввод логина c разной капсуляцией
        cy.get('#pass').type('qa_one_love1'); //Ввод верного пароля
        cy.get('#loginButton').click(); //Нажали кнопку войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверка что крестик виден пользователю
    })






})  