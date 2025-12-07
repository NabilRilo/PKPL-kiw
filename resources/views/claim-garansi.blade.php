@extends('layouts.app')

@section('title', 'Klaim Garansi')

@section('content')

<div class="container py-5">
<div class="row justify-content-center">
<div class="col-lg-8 col-md-10">
<h2 class="text-center mb-5 fw-bold text-primary">
<i class="mdi mdi-shield-check-outline me-2"></i> Formulir Pengajuan Klaim Garansi
</h2>

    {{-- Menampilkan pesan Flash (Success/Error dari Controller) --}}
    @if (session('success'))
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            <strong>Berhasil!</strong> {{ session('success') }}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    @endif

    @if (session('error'))
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>Gagal!</strong> {{ session('error') }}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    @endif

    {{-- Menampilkan Pesan Validasi Error (Jika ada input yang kurang) --}}
    @if ($errors->any())
        <div class="alert alert-warning mb-4 shadow-sm">
            <h6 class="alert-heading fw-bold">Perhatian: Mohon Periksa Kembali Input Anda</h6>
            <ul class="mb-0">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    {{-- LOGIKA BARU: Cek apakah klaim sudah ada untuk pesanan ini --}}
    @php
        // Anda perlu memastikan Controller memuat relasi claimGaransi atau langsung mencari klaimnya
        $existingClaim = \App\Models\ClaimGaransi::where('transaksi_id', $order->id)->latest()->first();
    @endphp

    @if ($existingClaim)
        <div class="alert alert-info shadow-sm mb-4">
            <h5 class="alert-heading fw-bold">Status Klaim Saat Ini</h5>
            <p class="mb-1">Anda sudah mengajukan klaim untuk pesanan ini pada tanggal **{{ $existingClaim->created_at->format('d F Y') }}**.</p>
            <p class="mb-0">Status terbaru adalah: 
                <span class="badge 
                    @if($existingClaim->status == 'Diterima') bg-success 
                    @elseif($existingClaim->status == 'Ditolak') bg-danger 
                    @elseif($existingClaim->status == 'Selesai') bg-primary
                    @else bg-warning text-dark 
                    @endif fw-bold p-2">
                    {{ $existingClaim->status }}
                </span>
            </p>
            @if ($existingClaim->status == 'Menunggu Konfirmasi')
                <hr>
                <p class="mb-0 small">Mohon tunggu proses verifikasi oleh tim kami. Formulir pengajuan baru dinonaktifkan.</p>
            @endif
        </div>
    @endif
    
    <div class="card shadow-lg border-0 rounded-4">
        <div class="card-body p-md-5 p-4">

            <h5 class="mb-3 text-secondary fw-semibold">Detail Transaksi</h5>
            <div class="bg-light p-3 rounded-3 mb-4 border">
                <div class="row">
                    <div class="col-md-6 mb-2">
                        <p class="mb-0"><strong>ID Pesanan:</strong> <span class="text-primary fw-bold">#{{ $order->id }}</span></p>
                    </div>
                    <div class="col-md-6 mb-2">
                        <p class="mb-0"><strong>Tanggal Beli:</strong> {{ $order->created_at->format('d M Y, H:i') }}</p>
                    </div>
                </div>
                <hr class="my-3">
                <p class="mb-2 fw-semibold">Produk yang Diklaim:</p>
                <ul class="list-unstyled mb-0">
                    @foreach ($order->items as $item)
                        <li class="text-muted small">
                            <i class="mdi mdi-check-circle-outline me-1 text-success"></i>
                            {{ $item->produk->nama }} <span class="badge bg-secondary-subtle text-secondary ms-1">{{ $item->jumlah }}x</span>
                        </li>
                    @endforeach
                </ul>
            </div>
            
            <h5 class="mb-3 text-secondary fw-semibold">Data Klaim</h5>
            
            {{-- Form dinonaktifkan jika klaim sudah ada dan belum selesai --}}
            <form action="{{ route('claim.garansi.submit', $order->id) }}" method="POST" enctype="multipart/form-data">
                @csrf
                
                <fieldset @if ($existingClaim && $existingClaim->status != 'Ditolak') disabled @endif>
                    <div class="mb-4">
                        <label for="alasan" class="form-label fw-bold">Alasan Lengkap Pengajuan Garansi <span class="text-danger">*</span></label>
                        <textarea name="alasan" id="alasan" class="form-control @error('alasan') is-invalid @enderror" rows="5" placeholder="Jelaskan secara detail kerusakan, cacat, atau alasan Anda mengajukan klaim..." required>{{ old('alasan') }}</textarea>
                        @error('alasan')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror
                    </div>

                    <div class="mb-4">
                        <label for="bukti" class="form-label fw-bold">Upload Bukti (Foto atau Video) <span class="text-danger">*</span></label>
                        <input type="file" name="bukti" id="bukti" class="form-control @error('bukti') is-invalid @enderror" accept="image/*,video/*" required>
                        <small class="form-text text-muted">
                            Maksimal 10MB. Format yang didukung: JPG, PNG, MP4, MOV. Bukti visual sangat diwajibkan.
                        </small>
                        @error('bukti')
                            <div class="invalid-feedback">{{ $message }}</div>
                        @enderror
                    </div>
                </fieldset>

                <div class="d-flex justify-content-between align-items-center pt-3">
                    <a href="{{ route('riwayat.pesanan') }}" class="btn btn-outline-secondary d-flex align-items-center">
                        <i class="mdi mdi-arrow-left me-1"></i> Kembali ke Riwayat
                    </a>
                    
                    {{-- Tombol Kirim hanya aktif jika klaim belum ada atau statusnya Ditolak (boleh mencoba lagi) --}}
                    <button type="submit" class="btn btn-primary fw-bold d-flex align-items-center shadow-sm hover-grow-1"
                        @if ($existingClaim && $existingClaim->status != 'Ditolak') disabled @endif>
                        <i class="mdi mdi-send-outline me-1"></i> Kirim Pengajuan Klaim
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>


</div>

</div>
@endsection
//sssadasdas