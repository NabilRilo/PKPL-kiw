<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Jalankan migrasi.
     */
    public function up(): void
    {
        Schema::create('claim_garansi', function (Blueprint $table) {
            $table->id();

            // Relasi ke tabel transaksis
            $table->foreignId('transaksi_id')->constrained('transaksis')->onDelete('cascade');

            // Kolom data garansi
            $table->string('nama_pembeli');
            $table->text('alasan');
            $table->string('bukti');
            $table->string('status')->default('Menunggu Konfirmasi');

            $table->timestamps();
        });
    }

    /**
     * Batalkan migrasi.
     */
    public function down(): void
    {
        Schema::dropIfExists('claim_garansi');
    }
};
