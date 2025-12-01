describe('Flow: Login → FishView → FishDetail → Tambah Keranjang', () => {

  // ===================================================
  // TC001 - Berhasil login dan menambahkan ikan ke keranjang (produk pertama)
  // ===================================================
  it('TC001 - Berhasil login dan menambahkan ikan ke keranjang', () => {
    cy.visit('http://127.0.0.1:8000/login');
    cy.get('input[name="email"]').type('ejut@gmail.com');
    cy.get('input[name="password"]').type('salahgueapa');
    cy.contains('Login').click();

    cy.visit('http://127.0.0.1:8000/fishView');
    cy.contains('Jelajahi Dunia Bawah Air Kami').should('be.visible');

    // klik produk pertama
    cy.get('.product-card').eq(0).within(() => {
      // klik link atau tombol detail yang ada di dalam card
      cy.contains(/lihat detail|detail/i).click();
    });

    // tambah ke keranjang
    cy.contains('Tambah').click();

    cy.visit('http://127.0.0.1:8000/keranjang');
    cy.get('.cart-item-card', { timeout: 7000 }).should('have.length.at.least', 1);
  });



  // ===================================================
  // TC002 - PASTI memilih card ke-2 (eq(1)) dan gagal karena stok kosong
  // ===================================================
  it('TC002 - Pilih card ke-2 lalu gagal menambah karena stok kosong', () => {
    // 1. Login
    cy.visit('http://127.0.0.1:8000/login');
    cy.get('input[name="email"]').type('ejut@gmail.com');
    cy.get('input[name="password"]').type('salahgueapa');
    cy.contains('Login').click();

    // 2. Masuk FishView
    cy.visit('http://127.0.0.1:8000/fishView');
    cy.contains('Jelajahi Dunia Bawah Air Kami').should('be.visible');

    // 3. PASTIKAN kita memilih card baris ke-2 secara langsung (eq(1))
    cy.get('.product-card').eq(1).within(() => {
      // klik link atau tombol detail yang ada di dalam card
      cy.contains(/lihat detail|detail/i).click();
    });
    // 4. DI HALAMAN DETAIL: pastikan ada indikasi stok kosong (format fleksibel)

    // tambah ke keranjang
    cy.contains('Tambah').click();
 // ⬅ INI BAGIAN PENTING
  // UI kamu HARUS mengeluarkan teks berikut (pilih salah satu yang ada)
  cy.contains(/stok habis|stok kosong|kosong|habis/i, { timeout: 5000 })
    .should('be.visible');

  // Pastikan keranjang kosong
  cy.visit('http://127.0.0.1:8000/keranjang');
  cy.get('.cart-item-card').should('have.length', 0);

  });

});
