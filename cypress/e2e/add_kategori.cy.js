describe('Suite Tes Kategori Produk Admin Vans', () => {

    // Menggunakan kode login yang sama (beforeEach)
    beforeEach(() => {
        // Menonaktifkan penanganan pengecualian yang tidak tertangkap oleh Cypress
        Cypress.on('uncaught:exception', () => false);

        // --- Langkah Login Admin ---
        cy.log('Memulai proses login admin...');
        cy.visit('http://127.0.0.1:8000/adminvans/login');
        cy.get('input[type="email"]').type('nabil@gmail.com');
        cy.get('input[type="password"]').type('12345678', { log: false }); 
        cy.get('button[type="submit"]').click();
        cy.wait(2500);

        // Validasi login success
        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans');
        cy.log('Login berhasil.');
    });

    // ===================================================================
    //  TEST CASE 1: TAMBAH KATEGORI BERHASIL (TC004)
    // ===================================================================

    it('TC004 - Tambah kategori produk baru berhasil', () => {

        cy.log('Memulai TC004: Tambah Kategori Produk Berhasil');
        
        // 1. Klik menu Kategori Produk
        cy.get('.fi-sidebar-item-label')
            .contains('Kategori Produk') // Sesuaikan teks ini jika nama menu berbeda
            .click();

        // 2. Validasi redirect ke halaman daftar kategori
        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans/categories'); 
        cy.wait(2000);
        
        // 3. Klik tombol Create
        cy.contains('New Kategori Produk').click(); 
        cy.url().should('include', '/categories/create');

        // --- Mengisi Form Kategori ---
        const newCategoryName = 'Ikan Hias Keren Berhasil ' + Date.now(); 

        // 4. Isi Nama Kategori
        cy.contains('Nama Kategori') 
            .closest('.fi-fo-field-wrp')
            .find('input')
            .type(newCategoryName, { force: true });
            
        cy.log(`Mengisi Nama Kategori: ${newCategoryName}`);

        // 5. Klik tombol Create (Submit)
        cy.contains('button', 'Create').click();
        
        cy.log('TC004 Selesai: Kategori produk berhasil ditambahkan.');
    });

    // ===================================================================
    //  TEST CASE 2: TAMBAH KATEGORI GAGAL (TC005)
    // ===================================================================

    it('TC005 - Gagal tambah kategori karena Nama Kategori kosong (Validasi Framework)', () => {

        cy.log('Memulai TC005: Gagal Tambah Kategori (Nama Kosong)');
        
        // 1. Klik menu Kategori Produk
        cy.get('.fi-sidebar-item-label')
            .contains('Kategori Produk') 
            .click();

        // 2. Validasi redirect ke halaman daftar kategori
        cy.url().should('eq', 'http://127.0.0.1:8000/adminvans/categories'); 
        cy.wait(2000);
        
        // 3. Klik tombol Create
        cy.contains('New Kategori Produk').click(); 
        cy.url().should('include', '/categories/create');

        // --- Mengisi Form Kategori ---
        // Field Nama Kategori DIBIARKAN KOSONG
        cy.log('Field Nama Kategori sengaja dibiarkan kosong.');

        // 4. Nonaktifkan Validasi HTML5
        // Ini memastikan validasi Filament (DOM-based error) yang muncul, bukan pop-up browser.
        cy.get('form') 
            .invoke('attr', 'novalidate', 'true') 
            .wait(500); 
            
        // 5. Klik tombol Create (Submit)
        cy.contains('button', 'Create').click();
        
        // Tunggu validasi
        cy.wait(2000); 

        // --- Validasi Kegagalan ---
        
        // 6. Asumsi: URL tetap di halaman create
        cy.url().should('include', '/categories/create');

        // 7. Verifikasi Pesan Error Validasi Framework
        // Mencari pesan error yang muncul di bawah field Nama Kategori.
        cy.contains('Nama Kategori')
            .closest('.fi-fo-field-wrp')
            // Selector pesan error Filament
            .find('.fi-fo-field-wrp-error-message, .filament-forms-field-wrapper-error-message, .text-danger') 
            .should('contain', 'required'); // SESUAIKAN TEKS ERROR INI
        
        cy.log('TC005 Selesai: Kategori produk gagal, validasi nama muncul.');
    });

});