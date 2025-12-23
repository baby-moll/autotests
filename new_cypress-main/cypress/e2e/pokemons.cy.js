describe('Любимая домашка_2',function () {
	it('e2e покупка нового автара', function (){
		cy.visit('https://pokemonbattle.ru/login');	//Переходим на сайт
		cy.get('#k_email').type('User_login'); //Ввод верного логина
		cy.get('#k_password').type('User_password');//Ввод верного пароля
		cy.get('.MuiButton-root').click();//Нажали войти
		cy.get('.header_card_trainer').click();//Проваливаемся в личный кабинет
		cy.get('[data-qa="shop"]').click();//Нажимаем кнопку смены аватара
		cy.get('.k_mobile > :nth-child(5) > #dropdown > img').click();
		cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4111 1111 1111 1111');//Ввод номера карты
		cy.get(':nth-child(1) > .style_1_base_input').type('1230'); // Ввод даты карты
		cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('124'); //Ввод cvv
		cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('Garik Martitosyan');//Ввод имени и фамилии
		cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();//Нажимаем оплатить
		cy.get('.style_1_base_input').type('56456'); //Вводим код пуш
		cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); //Нажимаем подтвердить
		cy.contains('Покупка прошла успешно').should('be.visible'); //Проверка надписи что покупка оплачена
     });
})










