describe('Suite Tes Produk Admin Vans: Berhasil dan Gagal', () => {

    beforeEach(() => {
        Cypress.on('uncaught:exception', () => false);

        cy.log('Memulai proses login admin...');
        cy.visit('http://127.0.0.1:8000/adminvans/login');
        cy.get('input[type="email"]').type('nabil@gmail.com');
        cy.get('input[type="password"]').type('12345678', { log: false }); 
        cy.get('button[type="submit"]').click();
        cy.wait(2500);

        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans');
        cy.log('Login berhasil.');
    });


    it('TC002 - Tambah produk baru berhasil', () => {

        cy.log('Memulai TC002: Tambah Produk Berhasil');

        cy.get('.fi-sidebar-item-label')
            .contains('Produk')
            .click();

        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans/tambahproduks');
        cy.contains('New Produk').click();
        cy.wait(2000);
        cy.contains('Kategori').click();
        cy.wait(2000);
        cy.get('input[type="search"]').type('ikan hias');
        cy.contains('Ikan Hias').click();

        cy.contains('Nama Produk')
            .closest('.fi-fo-field-wrp')
            .find('input')
            .type('Ikan Cupang Kerenn BERHASIL ' + Date.now(), { force: true }); 

        cy.contains('Deskripsi Produk')
            .closest('.fi-fo-field-wrp')
            .find('textarea') 
            .type('{selectall}{del}', { force: true }) 
            .wait(1000)
            .type('Ikan cupang keren dengan warna unik dan deskripsi lengkap.', { delay: 10, force: true });

        cy.wait(1000)
        cy.contains('Harga Produk')
            .closest('.fi-fo-field-wrp')
            .find('input')
            .type('25000', { force: true });

        cy.contains('Stok Produk')
            .closest('.fi-fo-field-wrp')
            .find('input')
            .type('50', { force: true });

        cy.contains('Gambar Utama')
            .closest('.fi-fo-field-wrp')
            .find('input[type="file"]')
            .selectFile('cypress/fixtures/Cupang-Double-Tail.jpg', { force: true });
        cy.wait(10000);
        cy.contains('button', 'Create').click();
    });

    // --- TEST CASE 2: TAMBAH PRODUK GAGAL (TC003) ---
    
    it('TC003 - Gagal tambah produk karena Deskripsi Produk kosong (Validasi Framework)', () => {

        cy.log('Memulai TC003: Gagal Tambah Produk (Deskripsi Kosong)');
        cy.get('.fi-sidebar-item-label')
            .contains('Produk')
            .click();

        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans/tambahproduks');

        cy.contains('New Produk').click();

        cy.wait(2000);
        cy.contains('Kategori').click();
        cy.wait(2000);
        cy.get('input[type="search"]').type('ikan hias');
        cy.contains('Ikan Hias').click();

        cy.contains('Nama Produk')
            .closest('.fi-fo-field-wrp')
            .find('input')
            .type('Ikan Gagal Tes Deskripsi Kosong', { force: true });

        cy.wait(10000); 
        cy.get('form') 
            .invoke('attr', 'novalidate', 'true') 
            .wait(500); 
        cy.contains('button', 'Create').click();
        cy.wait(2000); 
        
        cy.contains('Deskripsi Produk')
            .closest('.fi-fo-field-wrp')
            .find('.fi-fo-field-wrp-error-message, .filament-forms-field-wrapper-error-message, .text-danger') 
            .should('contain', 'required'); 
            
    });

});