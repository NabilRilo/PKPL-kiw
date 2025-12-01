describe('Login Feature Test', () => {

  it('TC001 - Login Berhasil', () => {
    cy.visit('http://127.0.0.1:8000/login');

    cy.get('input[name="email"]').type('ejut@gmail.com');
    cy.get('input[name="password"]').type('salahgueapa');

    cy.contains('Login').click();

    // ASSERT YANG BENAR → teks ada di halaman HomePage
    cy.contains('Vans Aquatic', { timeout: 7000 })
      .should('be.visible');
  });

  it('TC002 - Login Gagal', () => {
    cy.visit('http://127.0.0.1:8000/login');

    cy.get('input[name="email"]').type('kiwkiw@gmail.com');
    cy.get('input[name="password"]').type('salahgueapa');

    cy.contains('Login').click();

    // Sesuaikan dengan alert error login Anda
    cy.contains('Email atau Password salah.', { timeout: 5000 })
      .should('be.visible');
  });

});
