describe('Login Filament Admin Vans', () => {

    it('TC001 - Login ke dashboard admin Filament', () => {

        // Abaikan error Alpine (Component already registered / initialized)
        Cypress.on('uncaught:exception', () => false);

        // buka halaman admin Filament
        cy.visit('http://127.0.0.1:8000/adminvans/login');

        // pastikan form login muncul
        cy.contains('Sign in').should('be.visible');
        cy.contains('Email address').should('be.visible');
        cy.contains('Password').should('be.visible');

        // isi email admin
        cy.get('input[type="email"]').type('nabil@gmail.com');

        // isi password admin
        cy.get('input[type="password"]').type('12345678', { log: false });

        // klik tombol login
        cy.get('button[type="submit"]').click();

        // beri waktu Filament load
        cy.wait(500);

        // validasi redirect berhasil
        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans');
    });

    
    // ❌ TC002 — Login gagal: email salah
    it('TC002 - Login gagal karena email tidak terdaftar', () => {

        Cypress.on('uncaught:exception', () => false);

        cy.visit('http://127.0.0.1:8000/adminvans/login');

        cy.get('input[type="email"]').type('wrong@gmail.com'); 
        cy.get('input[type="password"]').type('12345678', { log: false });

        cy.get('button[type="submit"]').click();

        cy.wait(500);

        // Validasi: tetap di halaman login
        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans/login');

        // Validasi pesan error Filament
        cy.contains('These credentials do not match our records').should('be.visible');
    });


    // ❌ TC003 — Login gagal: password salah
    it('TC003 - Login gagal karena password salah', () => {

        Cypress.on('uncaught:exception', () => false);

        cy.visit('http://127.0.0.1:8000/adminvans/login');

        cy.get('input[type="email"]').type('nabil@gmail.com'); 
        cy.get('input[type="password"]').type('wrongpassword', { log: false });

        cy.get('button[type="submit"]').click();

        cy.wait(500);

        // Validasi tetap di halaman login
        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans/login');

        // Pesan error default Filament
        cy.contains('These credentials do not match our records').should('be.visible');
    });

});
