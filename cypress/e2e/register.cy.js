describe('Register Feature Test', () => {

  // ============================
  // TC001 - Register Berhasil
  // ============================
  it('TC001 - Register Berhasil', () => {
    cy.visit('http://127.0.0.1:8000/register');

    // Gunakan email random agar tidak bentrok
    const randomEmail = `user${Date.now()}@gmail.com`;

    cy.get('input[name="name"]').type('Nabil Rilo');
    cy.get('input[name="email"]').type(randomEmail);
    cy.get('input[name="password"]').type('salahgueapa');
    cy.get('input[name="password_confirmation"]').type('salahgueapa');

    cy.contains('Daftar').click();

    // Pastikan redirect ke halaman utama
    cy.contains('Vans Aquatic', { timeout: 7000 })
      .should('be.visible');
  });

  // ==============================================
  // TC002 - Register Gagal (Email Sudah Terdaftar)
  // ==============================================
  it('TC002 - Register Gagal - Email Sudah Terdaftar', () => {
    cy.visit('http://127.0.0.1:8000/register');

    // Gunakan email yang memang sudah ada di database
    cy.get('input[name="name"]').type('User Lama');
    cy.get('input[name="email"]').type('ejut@gmail.com'); // email sudah terdaftar
    cy.get('input[name="password"]').type('salahgueapa');
    cy.get('input[name="password_confirmation"]').type('salahgueapa');

    cy.contains('Daftar').click();

    // Pastikan muncul pesan error email sudah dipakai
    cy.contains('The email has already been taken.', { timeout: 5000 })
      .should('be.visible');
  });

});
