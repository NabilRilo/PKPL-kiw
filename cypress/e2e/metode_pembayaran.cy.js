describe('Checkout Vans Aquatic', () => {

    // ==========================
    // TC002 – CHECKOUT BERHASIL
    // ==========================
    it('TC002 - Checkout dengan COD dan mengisi data pengiriman', () => {

        // --- LOGIN ---
        cy.visit('http://127.0.0.1:8000/login');
        cy.get('input[name="email"]').type('ejut@gmail.com');
        cy.get('input[name="password"]').type('salahgueapa');
        cy.contains('Login').click();

        // --- FISH VIEW ---
        cy.visit('http://127.0.0.1:8000/fishView');
        cy.contains('Jelajahi Dunia Bawah Air Kami').should('be.visible');

        // klik produk pertama
        cy.get('.product-card').eq(0).within(() => {
            cy.contains(/lihat detail|detail/i).click();
        });

        // tambah ke keranjang
        cy.contains('Tambah').click();

        // --- BUKA KERANJANG ---
        cy.visit('http://127.0.0.1:8000/keranjang');
        cy.get('.cart-item-card', { timeout: 7000 }).should('have.length.at.least', 1);

        // lanjut ke pembayaran
        cy.contains(/checkout|lanjut bayar|lanjut ke pembayaran/i).click();

        // --- ISI DETAIL PENGIRIMAN ---
        cy.get('input[name="nama"]').clear().type('nabil');
        cy.get('textarea[name="alamat"]').type('asdasdasdas');
        cy.get('input[name="no_hp"]').type('231231231231');

        // --- PILIH COD ---
        cy.get('#metode-cod').check({ force: true });

        // --- BAYAR SEKARANG ---
        cy.contains(/bayar sekarang/i).click();

        // --- VALIDASI SUKSES ---
        cy.url().should('include', '/pesanan/sukses');
        cy.contains(/berhasil|terima kasih|pesanan diterima|sukses/i)
            .should('be.visible');
    });



    // ==========================
    // TC003 – CHECKOUT GAGAL
    // ==========================
    it('TC003 - Gagal checkout karena alamat kosong sehingga tidak bisa bayar', () => {

        // --- LOGIN ---
        cy.visit('http://127.0.0.1:8000/login');
        cy.get('input[name="email"]').type('ejut@gmail.com');
        cy.get('input[name="password"]').type('salahgueapa');
        cy.contains('Login').click();

        // --- FISH VIEW ---
        cy.visit('http://127.0.0.1:8000/fishView');
        cy.contains('Jelajahi Dunia Bawah Air Kami').should('be.visible');

        // klik produk pertama
        cy.get('.product-card').eq(0).within(() => {
            cy.contains(/lihat detail|detail/i).click();
        });

        // tambah ke keranjang
        cy.contains('Tambah').click();

        // --- BUKA KERANJANG ---
        cy.visit('http://127.0.0.1:8000/keranjang');
        cy.get('.cart-item-card', { timeout: 7000 }).should('have.length.at.least', 1);

        // --- LANJUT BAYAR ---
        cy.contains(/checkout|lanjut bayar|lanjut ke pembayaran/i).click();

        // --- NAMA & HP DIISI, ALAMAT DIKOSONGKAN ---
        cy.get('input[name="nama"]').clear().type('nabil');
        cy.get('input[name="no_hp"]').type('231231231231');

        // pastikan textarea alamat kosong
        cy.get('textarea[name="alamat"]').should('have.value', '');

        // --- PILIH COD ---
        cy.get('#metode-cod').check({ force: true });

// --- VALIDASI GAGAL SETELAH KLIK BAYAR SEKARANG ---
cy.contains(/bayar sekarang/i).click({ force: true });

    });

});
