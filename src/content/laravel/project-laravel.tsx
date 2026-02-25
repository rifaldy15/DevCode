import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ProjectLaravel() {
  return (
    <>
      <h1>Project Laravel: Perpustakaan Digital MVC Asli</h1>
      <p>
        Tak ada yang lebih memuaskan ketimbang memadukan kepingan <i>Route</i>{" "}
        pintu jalan, pilar bata <i>Controller</i> wasit kalkulator, laci
        penyimpanan database <i>Model</i>, dan wajah rupawan tampilan{" "}
        <i>Blade View</i>! Mari buat aplikasi inventarisasi rak Perpustakaan
        Sederhana.
      </p>

      <h2>Skenario Project Singkat</h2>
      <p>
        Aplikasi web "Katalog Peminjaman Buku". Kita butuh tabel Data Database
        Buku, satu halaman layar daftar buku-buku berderet, dan satu tombol
        fungsi sakti saklar (Toggle) untuk menandai pinjaman buku jika ada
        pemustaka yang nekat membawa lari buku keluar meminjam.
      </p>

      <h3>1. Arsitek Mempersiapkan Lahan Database & Alat Bawaan</h3>
      <p>
        Luncurkan rudal asisten Artisan di Terminalmu yang mencetak SEMUA
        peralatan dalam satu kali sentak!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`# Perintah sakti "Membuat Model, Migration File, Controller sekalian satu nafas!"
php artisan make:model BukuHarian -mrc`}
      />

      <p>
        Edit Skema File Migrationnya agar punya selompot Kolom Kolom Penyimpan
        Karakter (Judul & Status Pinjam). Lalu Jangan Lupa Lakukan penembakan{" "}
        <code>php artisan migrate</code> ke awan database phpmyadmin.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// DATABASE MIGRATIONS - BUKU HARIAN
public function up()
{
    Schema::create('buku_harian', function (Blueprint $table) {
        $table->id();
        $table->string('judul_buku');
        $table->string('nama_pengarang');
        // Status awal Default = Murni Utuh (FALSE/0 dipinjam)
        $table->boolean('sedang_dipinjam')->default(false);
        $table->timestamps();
    });
}`}
      />

      <h3>2. Akuntan Meramu Pengiriman Tampilan UI Kasir (Controller)</h3>
      <p>
        Suntik paku kodingan fungsi tarikan semua Buku yang nganggur di piring
        Gudang Rak Database, lalu sodorkan memuntahkan mereka satu array
        lembaran utuh ke Wajah Layar Kaca Blade.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// FILE CONTROLLER: BukuHarianController.php
namespace App\\Http\\Controllers;
use App\\Models\\BukuHarian;

class BukuHarianController extends Controller
{
    public function pampang_semua()
    {
       // Hisap Data Laci
       $paketDataTarik = BukuHarian::all();

       // Limpahkan buang ke Wajah File Blade ('index_tabel_buku')
       return view('index_tabel_buku', compact('paketDataTarik')); 
       // Note: fungsi compact sama saja mempersingkat array map key->value tadi..
    }

    public function aksi_rubah_pinjam($idBukuTarget)
    {
       // Temukan tersangkanya
       $bendaTertuju = BukuHarian::findOrFail($idBukuTarget);
       
       // Jungkir-balikkan sifat aslinya pake operator balikan asinkron
       $bendaTertuju->sedang_dipinjam = !$bendaTertuju->sedang_dipinjam;
       
       $bendaTertuju->save();

       // LEMPAR PAKSA KEMBALI KLIENNYA KE HALAMAN DEPAN! (Menghindari Layar Resubmit F5 Reload Error)
       return back()->with('notifikasi_ijo', 'Buku sukses dieksekusi dipinjam balik!');
    }
}
`}
      />

      <h3>3. Sang Dekorator Memahat Dinding (Blade View)</h3>
      <p>
        Panggil gulungan data Arrays List tadi dan cacah-cacah perulangan
        daftarnya <i>Foreach</i> di tabel HTML nya!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="html"
        initialCode={`<!-- FILE BLADE: resources/views/index_tabel_buku.blade.php -->
<html>
<body>
  <h1>Perpustakaan Kaca Berdebu</h1>

  <!-- Membuka Alert Sinyal Pesan Konfirmasi 'Hore Balik' jika ada sesion tadi! -->
  @if(session('notifikasi_ijo'))
      <div style="background: chartreuse; padding: 10px;">
          {{ session('notifikasi_ijo') }}
      </div>
  @endif

  <table border="1" cellpadding="10">
    <tr> 
        <th>ID. No</th> <th>Karangan Judul Buku</th> <th>Aksi Peminjaman</th> 
    </tr>

    <!-- PERULANGAN MENGGULUNG -->
    @foreach($paketDataTarik as $bukuA Satuan)
      <tr>
         <td> {{ $Satuan->id }} </td>
         <td>
             <strong> {{ $Satuan->judul_buku }} </strong> oleh {{ $Satuan->nama_pengarang }}
             <br>
             Status Terkini Kawasan: 
             <!-- Kalo kondisinya IYE TRUE dipinjam bilang gini: -->
             @if($Satuan->sedang_dipinjam) 
                <span style="color:red">AWAS BUKU KOSONG DIBAWA LARI!</span>
             @else
                <span style="color:blue">Aman Nganggur Lurd Tergeletak</span>
             @endif
         </td>
         <td>
            <!-- FORMULIR MELEMPAR AKSI -->
            <form method="POST" action="/ubah-status-buku/{{ $Satuan->id }}">
               @csrf   <!-- JIMAT PELINDUNG PENANGKAL JAHAT HACKER XSS BOT! -->
               <button type="submit"> UBAH STATUS GANTIKAN! </button>
            </form>
         </td>
      </tr>
    @endforeach

  </table>
</body>
</html>`}
      />

      <h3>4. Menunjuk Pembatas Rutenya (Tol web.php)</h3>
      <p>
        Tahap penutup, paku tiangnya di rute file supaya orang yang buka
        websitenya mendadak kesedot ke fungsi controllernya.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`use App\\Http\\Controllers\\BukuHarianController;

// Rute Pintu Utama
Route::get('/', [BukuHarianController::class, 'pampang_semua']);

// Rute Eksekusi Laci Latar Belakang (Methode POST dilarang GET kalo ngubah database!)
Route::post('/ubah-status-buku/{id_sasarannya}', [BukuHarianController::class, 'aksi_rubah_pinjam']);`}
      />

      <InfoBox type="tip" title="Selangkah Sedikit Selesai">
        Dengan keempat file ini tersambung berputar sempurna, kamu secara
        mandiri baru saja berhasil merakit 60% kerangka kehidupan Website Bisnis
        modern berbasis Laravel MVC Profesional. Tinggal diperbanyak,
        dipercantik Tailwind CSS bladenya, dan siap direkrut perusahaan manapun!
      </InfoBox>
    </>
  );
}
