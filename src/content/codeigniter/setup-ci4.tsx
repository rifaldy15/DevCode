import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function SetupCi4() {
  return (
    <>
      <h1>CodeIgniter 4: Setup &amp; Instalasi</h1>
      <p>
        <strong>CodeIgniter 4 (CI4)</strong> adalah penerus resmi dari
        CodeIgniter 3. Berbeda dengan pendahulunya yang bisa copy-paste folder,
        CI4 dibangun ulang dari nol dengan arsitektur modern:{" "}
        <strong>Namespace</strong>, <strong>PSR-4 Autoloading</strong>,{" "}
        <strong>Composer</strong>, dan <strong>CLI bawaan (spark)</strong>.
        Hasilnya? Framework yang tetap ringan dan cepat, tapi kini setara
        standar industri dunia.
      </p>

      <h2>1. Persyaratan Sistem</h2>
      <ul>
        <li>PHP versi 8.1 atau lebih baru</li>
        <li>
          Ekstensi PHP: <code>intl</code>, <code>mbstring</code>,{" "}
          <code>json</code>, <code>mysqlnd</code>
        </li>
        <li>Composer (manajer paket PHP modern)</li>
        <li>Database: MySQL 5.7+ / MariaDB 10.3+ / PostgreSQL / SQLite3</li>
      </ul>

      <h2>2. Instalasi via Composer</h2>
      <p>
        Berbeda dengan CI3 yang tinggal unduh ZIP, CI4 menggunakan Composer
        sebagai standar instalasi. Buka terminal dan jalankan:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Buat project CI4 baru bernama "toko-online"
composer create-project codeigniter4/appstarter toko-online

# Masuk ke folder project
cd toko-online

# Jalankan server development bawaan CI4
php spark serve

# ✅ Buka browser: http://localhost:8080
# Layar "Welcome to CodeIgniter 4!" akan menyambut!`}
      />

      <InfoBox type="info" title="php spark — CLI Ajaib CI4">
        CI4 punya alat baris perintah bernama <code>php spark</code> yang mirip
        dengan <code>php artisan</code> di Laravel. Kamu bisa membuat
        Controller, Model, Migration, dan lain-lain tanpa mengetik manual. Ketik{" "}
        <code>php spark list</code> untuk melihat semua perintah tersedia!
      </InfoBox>

      <h2>3. Struktur Folder CI4</h2>
      <p>
        Struktur CI4 sangat berbeda dari CI3. Kodemu sekarang berada di folder{" "}
        <code>app/</code>, bukan <code>application/</code>.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`toko-online/
├── app/                   ← KODE APLIKASIMU DI SINI
│   ├── Config/            ← Pengaturan Database, Routes, App, dsb.
│   ├── Controllers/       ← Logika bisnis (menerima request, kirim response)
│   ├── Models/            ← Interaksi dengan Database
│   ├── Views/             ← Tampilan HTML (template)
│   ├── Filters/           ← Middleware (auth, CORS, dsb.)
│   └── Database/
│       └── Migrations/    ← Versi kontrol skema database
├── public/                ← Folder publik (index.php, CSS, JS, gambar)
├── writable/              ← Log, cache, session (harus writable)
├── tests/                 ← Unit testing
├── .env                   ← Konfigurasi environment (JANGAN commit ke Git!)
└── spark                  ← CLI tool CI4`}
      />

      <h2>4. Konfigurasi Environment (.env)</h2>
      <p>
        CI4 menggunakan file <code>.env</code> untuk menyimpan konfigurasi
        sensitif. Salin file contohnya dan ubah sesuai kebutuhanmu:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Salin file contoh .env
cp env .env`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="ini"
        initialCode={`# File: .env

# Aktifkan mode development (tampilkan error detail)
CI_ENVIRONMENT = development

# Konfigurasi Database
database.default.hostname = localhost
database.default.database = db_tokoonline
database.default.username = root
database.default.password =
database.default.DBDriver = MySQLi
database.default.port = 3306

# Base URL aplikasi
app.baseURL = 'http://localhost:8080/'`}
      />

      <InfoBox type="warning" title="Jangan Lupa Ubah di Production!">
        Saat deploy ke server sungguhan, <strong>wajib</strong> ubah{" "}
        <code>CI_ENVIRONMENT</code> ke <code>production</code>. Mode development
        menampilkan semua error detail dan stack trace — ini berbahaya jika
        dilihat publik karena bisa mengekspos struktur aplikasi dan kredensial
        database-mu!
      </InfoBox>

      <h2>5. Perbedaan Utama CI3 vs CI4</h2>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`┌────────────────────┬───────────────────┬───────────────────────┐
│ Fitur              │ CodeIgniter 3     │ CodeIgniter 4         │
├────────────────────┼───────────────────┼───────────────────────┤
│ PHP Minimum        │ PHP 5.6           │ PHP 8.1+              │
│ Instalasi          │ Download ZIP      │ Composer              │
│ Namespace          │ ❌ Tidak ada      │ ✅ PSR-4 Autoloading  │
│ CLI Tool           │ ❌ Tidak ada      │ ✅ php spark          │
│ Migration          │ Terbatas          │ ✅ Lengkap + Seeder   │
│ Routing            │ config/routes.php │ Config/Routes.php     │
│ ORM / Query Builder│ Active Record     │ ✅ Model Entity       │
│ Middleware         │ Hooks (terbatas)  │ ✅ Filters (modern)   │
│ Testing            │ ❌ Sulit          │ ✅ PHPUnit bawaan     │
└────────────────────┴───────────────────┴───────────────────────┘`}
      />

      <InfoBox type="tip" title="Untuk Kamu yang Sudah Bisa CI3">
        Jangan takut! Konsep inti MVC tetap sama. Yang berubah adalah cara
        penulisan (namespace, type hinting) dan tooling (Composer, spark, .env).
        Jika kamu sudah paham CI3, kamu akan menguasai CI4 jauh lebih cepat!
      </InfoBox>
    </>
  );
}
