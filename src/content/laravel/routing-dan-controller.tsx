import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function RoutingDanController() {
  return (
    <>
      <h1>Routing dan Controller di Laravel</h1>
      <p>
        Bagaimana Laravel menuntun pengetikan URL browser user sampai ke kode
        logikam yang mengeksekusinya? Jawabannya ada di file penjaga gerbang tol{" "}
        <code>routes/web.php</code>.
      </p>

      <h2>
        1. Dasar-Dasar Routing (File <code>routes/web.php</code>)
      </h2>
      <p>
        Sangat mudah dibaca (Human-Readable).{" "}
        <i>
          "Rute dapatkan garis miring URL (/) lalu kembalikan Tampilan File HTML
          ber-merk salam 'welcome'."
        </i>
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php

use Illuminate\\Support\\Facades\\Route;

// Kalo usernya ngetik URL biasa www.web.com/  (Halaman beranda GET)
Route::get('/', function () {
    return view('welcome'); // Memanggil file layarnya "welcome.blade.php"
});

// Respon langsung menolak teks biasa
Route::get('/halo', function () {
    return "Halo, selamat menikmati PHP Merah!";
});`}
      />

      <h2>2. Routing Dinamis Parameter</h2>
      <p>
        Menangkap alamat URL tebakan orang (Contoh Buka Profil Si{" "}
        <code>/profil/45</code>). Kita tangkap kurung Kurawal.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`Route::get('/profil/{id_pengguna}', function (string $id_pengguna) {
    return "Saya sedang melihat biodata orang bernomor absen: " . $id_pengguna;
});`}
      />

      <h2>3. Beranjak Memakai Controller! (Standar Pabrik Pro)</h2>
      <p>
        Kalau kita gabungkan semua logika ngitung gaji, database dan if() di
        dalam file route tadi, rute halamannya akan menggendut kembung kepenuhan
        panjang jutaan baris. Semua tugas rumit wajib kita lempar delegasikan
        "Di-oper" ke si Bos Ahli <strong>Controller</strong>!
      </p>

      <p>Buat Controller dari teminal mesin asisten:</p>
      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`php artisan make:controller PegawaiController`}
      />

      <p>
        Dua Detik kemudian ia menghasilkan file baru yang isinya kita edit
        seperti ini:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php
// FILE: app/Http/Controllers/PegawaiController.php

namespace App\\Http\\Controllers;
use Illuminate\\Http\\Request;
use App\\Models\\DataPegawai;

class PegawaiController extends Controller
{
    // Ciptakan Fungsi Aksi bernama Index bebas
    public function tampilkan_beranda() {
       // Misal cari Data Array
       $kumpulanOrang = [
          ["nama" => "Eko", "jabatan" => "Supir"],
          ["nama" => "Ayu", "jabatan" => "Kasir"]
       ];

       // Melempar Array ini sebagai Surat Kurir Paketan Variabel 'list_p' ke Layar Depan Template Blade 
       return view('layar_sistem_tabel', ['list_p' => $kumpulanOrang]);
    }
}
`}
      />

      <p>
        Sekarang, bagaimana cara file tol <code>routes</code> menghubungkan URL
        dengan file Bos Akuntan Controller tadi? Sambungkan lewat Import{" "}
        <code>use</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`<?php
// KEMBALI KE FILE RUTE UTAMA (routes/web.php)

use App\\Http\\Controllers\\PegawaiController;

// Panggil Route metode Get.. bila Orang ngetik '/daftar-staff' arahkan sasarannya untuk menembak fungsi 'tampilkan_beranda' di Pistol class PegawaiController..
Route::get('/daftar-staff', [PegawaiController::class, 'tampilkan_beranda']);`}
      />

      <InfoBox type="info" title="Langkah MVC Sejati">
        Ini adalah rutinitas yang akan selalu berputar siklusnya jika kamu dapat
        pekerjaan orderan fitur baru. Minta robot <code>artisan make</code>{" "}
        membuatkan File Controller ⟶ Daftarkan nama fungsinya di File{" "}
        <code>web.php</code> ⟶ Bangun tampilan layar aslinya di folder{" "}
        <code>resources/views/...</code> !
      </InfoBox>
    </>
  );
}
