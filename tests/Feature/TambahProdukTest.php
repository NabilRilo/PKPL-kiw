<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;
use App\Filament\Resources\TambahprodukResource\Pages\CreateTambahproduk;

class TambahProdukTest extends TestCase
{
    use RefreshDatabase;

    // 1️⃣ Harga terlalu kecil (<1000)
    public function test_harga_terlalu_kecil()
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();

        Livewire::actingAs($user)
            ->test(CreateTambahproduk::class)
            ->set('data.nama', 'Ikan Koi')
            ->set('data.harga', 500) // kurang dari 1000
            ->set('data.stok', 10)
            ->set('data.category_id', $category->id)
            ->set('data.deskripsi', 'Deskripsi valid minimal 20 karakter.')
            ->call('create')
            ->assertHasErrors(['data.harga' => 'min']);
    }

    // 2️⃣ Harga terlalu besar (>100.000.000)
    public function test_harga_terlalu_besar()
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();

        Livewire::actingAs($user)
            ->test(CreateTambahproduk::class)
            ->set('data.nama', 'Ikan Arwana Super Red')
            ->set('data.harga', 200000000) // lebih dari batas
            ->set('data.stok', 10)
            ->set('data.category_id', $category->id)
            ->set('data.deskripsi', 'Deskripsi valid minimal 20 karakter.')
            ->call('create')
            ->assertHasErrors(['data.harga' => 'max']);
    }

    // 3️⃣ Deskripsi terlalu pendek (<20 karakter)
    public function test_deskripsi_terlalu_pendek()
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();

        Livewire::actingAs($user)
            ->test(CreateTambahproduk::class)
            ->set('data.nama', 'Ikan Cupang')
            ->set('data.harga', 15000)
            ->set('data.stok', 5)
            ->set('data.category_id', $category->id)
            ->set('data.deskripsi', 'pendek') // kurang dari 20 karakter
            ->call('create')
            ->assertHasErrors(['data.deskripsi' => 'min']);
    }

    // 4️⃣ Stok tidak boleh negatif
    public function test_stok_tidak_boleh_negatif()
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();

        Livewire::actingAs($user)
            ->test(CreateTambahproduk::class)
            ->set('data.nama', 'Ikan Guppy')
            ->set('data.harga', 12000)
            ->set('data.stok', -3) // tidak boleh minus
            ->set('data.category_id', $category->id)
            ->set('data.deskripsi', 'Deskripsi valid minimal 20 karakter.')
            ->call('create')
            ->assertHasErrors(['data.stok' => 'min']);
    }

    // 5️⃣ Nama produk wajib diisi
    public function test_nama_wajib_diisi()
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();

        Livewire::actingAs($user)
            ->test(CreateTambahproduk::class)
            ->set('data.nama', '') // kosong
            ->set('data.harga', 20000)
            ->set('data.stok', 10)
            ->set('data.category_id', $category->id)
            ->set('data.deskripsi', 'Deskripsi valid minimal 20 karakter.')
            ->call('create')
            ->assertHasErrors(['data.nama' => 'required']);
    }
}
