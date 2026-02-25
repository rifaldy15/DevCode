import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function SetupCi3() {
  return (
    <>
      <h1>CodeIgniter 3: Sang Legenda Ringan PHP</h1>
      <p>
        Bila membahas kerangka kerja PHP jadul paling bersejarah dan
        mendarah-daging di seluruh instansi pemerintahaan sekolah kampus dan
        dinas daerah di Indonesia, pemenangnya mutlak adalah{" "}
        <strong>CodeIgniter 3 (CI3)</strong>.
      </p>
      <p>
        Meskipun sudah ada penerusnya yakni CodeIgniter 4 (dan para raksasa
        modern seperti Laravel), lowongan kerja memelihara (<i>maintenance</i>)
        tulang punggung aplikasi pemerintahan masa lampau ini tidak akan pernah
        sepi hingga dua dekade mendatang. CI3 disenangi karena tidak butuh{" "}
        <i>Composer</i> (tinggal Copy Paste folder), sangat enteng di server
        jadul sekalipun, dan cara belajarnya luar biasa dangkal mudah dipahami
        bagi Mahasiswa Pemula penganut MVC murni.
      </p>

      <h2>1. Unduh dan Pemasangan Copy-Paste Murni</h2>
      <p>
        Lupakan layar hitam kutik <code>npm</code> atau <code>composer</code>.
        Berikut gaya klasik:
      </p>

      <ol>
        <li>
          Buka{" "}
          <a
            href="https://codeigniter.com/user_guide_3/installation/downloads.html"
            target="_blank"
            className="font-bold underline text-blue-500 hover:text-blue-600">
            Situs Resmi Unduhan CI3 Klasik
          </a>
          . Unduh ekstensi File Zip mentahannya.
        </li>
        <li>
          Buka program Server Lokal kamu (XAMPP). Cari folder{" "}
          <code>htdocs</code>.
        </li>
        <li>
          Masukkan Ekstrak isi file zip tadi ke folder baru bernama{" "}
          <code>GudangProyekku</code>.
        </li>
        <li>
          Buka Google Chromemu, ketik di kotak URL atas:{" "}
          <code>http://localhost/GudangProyekku</code>
        </li>
        <li>
          SELAMAT! Layar <i>"Welcome to CodeIgniter!"</i> sudah menyambutmu
          dengan hangat.
        </li>
      </ol>

      <h2>2. Struktur Anatomi Folder CI3</h2>
      <p>
        Perbedaan mencolok antara CI3 dengan Framework modern adalah semua
        kodenya dipendam di satu lubang folder <code>application</code>.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="md"
        initialCode={`GudangProyekku/
├── application/       <-- INI NYAWA APLIKASI KITA ADA DISINI SEMUA
│   ├── config/        <-- Tempat mengatur Kunci Password Database & Link Rute
│   ├── controllers/   <-- Tempat Wasit File Bos PHP (Logika Hitung & Mengambil Keputusan)
│   ├── models/        <-- Satpam Penarik Ulur data ke/Gudang Database phpmyadmin
│   └── views/         <-- File Halaman Kulit Wajah Layout HTML murni mu!
├── system/            <-- JANGAN PERNAH MENYENTUH ISI FOLDER INI! INI MESIN INTI CI3
└── index.php          <-- Pintu gerbang utama lalu lintasnya`}
      />

      <h2>3. Ritual Konfigurasi Wajib Hari Pertama Biasa</h2>
      <p>
        Sebelum mulai ngoding CI3 asyik, kita selalu punya kewajiban membongkar
        mur setingan baut konfigurasi.
      </p>

      <h3>
        A. Buka file <code>application/config/config.php</code>
      </h3>
      <p>
        Cari baris variabel <code>base_url</code>. Ini adalah tali jangkar akar
        web kita jika di <i>hosting</i> di internet asli.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// Jika masih lokalan kerjanya
$config['base_url'] = 'http://localhost/GudangProyekku/'; 
`}
      />

      <h3>
        B. Buka file <code>application/config/database.php</code>
      </h3>
      <p>
        Sambungkan kabel listrik kompresornya ke mesin penampang data phpMyAdmin
        XAMPP.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`$db['default'] = array(
   'dsn'	  => '',
   'hostname' => 'localhost',
   'username' => 'root',      // Standar Nama Akun Xampp default.
   'password' => '',          // Memang aslinya Sengaja Kosong
   'database' => 'db_gudang', // Nama Database bikinanmu di phpmyadmin
);`}
      />

      <h3>C. Aktifkan Alat Sihir Otomatis (Autoload.php)</h3>
      <p>
        Supaya fungsi perpustakaan penyambung Database tadi tidak perlu diketik
        satu-satu disetiap Halaman, kita colokan paksa biar idup sejak menit
        pertama web dinyalakan.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="php"
        initialCode={`// Edit di: application/config/autoload.php

// Panggil Penarik Tali Database aktif, dan Pemanggil Sesi Login Cookie!
$autoload['libraries'] = array('database', 'session'); 

// Autoload helper URL biar nanti kita gampang nyelipin link CSS file/ Gambar HTML
$autoload['helper'] = array('url', 'form'); `}
      />

      <InfoBox type="info" title="Awas Virus URL 'index.php' !">
        CI3 Punya kecacatan bawaan jadul dimana dia akan meyelipkan tulisan
        najis <code>index.php</code> murni di setiap link antar halamanmu.
        Contohnya <code>www.toko.com/index.php/belanja</code>.
        <br />
        <br />
        Untuk menghilangkan bisul tersebut, kamu wajib meng-copy kode{" "}
        <strong>File .htaccess</strong> penghancur index dari forum
        StackOverflow goggle, lalu meletakan nyelipkannya tepat di luar folder
        akarnya barengan sama <code>index.php</code> utamanya.
      </InfoBox>
    </>
  );
}
