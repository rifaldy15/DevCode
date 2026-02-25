import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function FiltersSecurityCi4() {
  return (
    <>
      <h1>Filters &amp; Security di CI4</h1>
      <p>
        Di CI3, kamu mungkin mengenal <em>Hooks</em> untuk menjalankan kode
        sebelum/sesudah Controller. Di CI4, fitur ini berevolusi menjadi{" "}
        <strong>Filters</strong> — middleware modern yang menjaga gerbang setiap
        request. Filter adalah fondasi keamanan aplikasi: autentikasi,
        otorisasi, CORS, rate limiting, dan banyak lagi.
      </p>

      <h2>1. Apa itu Filter?</h2>
      <p>
        Filter adalah kode yang berjalan <strong>sebelum</strong> (before) atau{" "}
        <strong>sesudah</strong> (after) Controller dieksekusi. Bayangkan satpam
        di pintu gedung — ia memeriksa identitas sebelum kamu masuk, dan
        memeriksa barang bawaan saat kamu keluar.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`Request dari Browser
       │
       ▼
┌─────────────┐
│  BEFORE     │ ← Cek login? Cek role admin? Block IP jahat?
│  Filter     │   Jika tidak lolos → Redirect ke /login (request BERHENTI)
└──────┬──────┘
       │ (Lolos)
       ▼
┌─────────────┐
│ Controller  │ ← Proses logika bisnis seperti biasa
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  AFTER      │ ← Tambah header keamanan? Log aktivitas?
│  Filter     │
└──────┬──────┘
       │
       ▼
  Response ke Browser`}
      />

      <h2>2. Membuat Filter Autentikasi</h2>
      <p>
        Mari buat filter yang memeriksa apakah user sudah login. Filter ini juga
        bisa memeriksa role user (admin/user) menggunakan argumen:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Generate filter baru
php spark make:filter Auth

# Hasilnya: app/Filters/Auth.php`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Filters/Auth.php
namespace App\\Filters;

use CodeIgniter\\HTTP\\RequestInterface;
use CodeIgniter\\HTTP\\ResponseInterface;
use CodeIgniter\\Filters\\FilterInterface;

class Auth implements FilterInterface
{
    /**
     * Dijalankan SEBELUM Controller
     * Cek apakah user sudah login
     */
    public function before(RequestInterface $request, $arguments = null)
    {
        // Cek session login
        if (!session()->get('isLoggedIn')) {
            // Belum login → tendang ke halaman login!
            return redirect()->to('/login')
                             ->with('peringatan', '⚠️ Silakan login terlebih dahulu!');
        }

        // Cek role (jika ada argumen 'admin')
        if ($arguments && in_array('admin', $arguments)) {
            if (session()->get('role') !== 'admin') {
                return redirect()->to('/dashboard')
                                 ->with('peringatan', '🚫 Akses khusus Admin!');
            }
        }

        // Lolos! Lanjut ke Controller...
    }

    /**
     * Dijalankan SESUDAH Controller
     */
    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Bisa digunakan untuk logging, menambah header, dsb.
    }
}`}
      />

      <h2>3. Mendaftarkan Filter</h2>
      <p>
        Setelah dibuat, filter harus didaftarkan di file konfigurasi agar CI4
        mengenali alias-nya dan tahu kapan harus menjalankannya:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Config/Filters.php
namespace Config;

use CodeIgniter\\Config\\Filters as BaseFilters;

class Filters extends BaseFilters
{
    // Daftarkan alias filter
    public array $aliases = [
        'csrf'     => \\CodeIgniter\\Filters\\CSRF::class,
        'toolbar'  => \\CodeIgniter\\Filters\\DebugToolbar::class,
        'auth'     => \\App\\Filters\\Auth::class,     // ← Filter buatanmu!
    ];

    // Filter yang aktif untuk SEMUA request
    public array $globals = [
        'before' => [
            'csrf',  // CSRF aktif di semua form POST
        ],
    ];
}`}
      />

      <h2>4. Memasang Filter ke Routes</h2>
      <p>
        Sekarang kita terapkan filter ke route-route yang perlu dilindungi.
        Gunakan <code>group()</code> untuk menerapkan filter ke sekelompok route
        sekaligus:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Config/Routes.php

// Halaman PUBLIK — tanpa filter
$routes->get('/', 'Home::index');
$routes->get('/login', 'Auth::login');
$routes->post('/login/proses', 'Auth::proses');

// Halaman yang BUTUH LOGIN — pakai filter 'auth'
$routes->group('', ['filter' => 'auth'], static function($routes) {
    $routes->get('/dashboard', 'Dashboard::index');
    $routes->get('/profil', 'Profil::index');
    $routes->resource('produk', ['controller' => 'Produk']);
});

// Halaman KHUSUS ADMIN — pakai filter 'auth' dengan argumen 'admin'
$routes->group('admin', ['filter' => 'auth:admin'], static function($routes) {
    $routes->get('users', 'Admin\\Users::index');
    $routes->get('settings', 'Admin\\Settings::index');
});`}
      />

      <h2>5. Keamanan Bawaan CI4</h2>
      <p>
        Selain Filter custom, CI4 menyediakan fitur keamanan out-of-the-box:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// 1. XSS Prevention — Escape semua output!
echo esc($inputUser);              // HTML escape
echo esc($url, 'url');             // URL escape
echo esc($jsVar, 'js');            // JavaScript escape

// 2. SQL Injection Prevention — Gunakan Query Builder!
// ❌ BAHAYA (raw query + variabel langsung):
$db->query("SELECT * FROM users WHERE id = " . $inputUser);

// ✅ AMAN (Query Builder dengan parameter binding):
$db->table('users')->where('id', $inputUser)->get();

// 3. CSRF Protection — Otomatis aktif!
// Pastikan setiap form POST mengandung token:
<?= csrf_field() ?>

// 4. Password Hashing — Jangan pernah simpan password mentah!
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
// Verifikasi:
if (password_verify($inputPassword, $hashedPasswordFromDB)) {
    // Password cocok!
}

// 5. Content Security Policy
$response->setHeader('X-Content-Type-Options', 'nosniff');
$response->setHeader('X-Frame-Options', 'DENY');`}
      />

      <InfoBox type="warning" title="Checklist Keamanan Wajib">
        1. ✅ Selalu gunakan <code>esc()</code> saat menampilkan data user.
        <br />
        2. ✅ Gunakan Query Builder, jangan raw query dengan variabel langsung.
        <br />
        3. ✅ Aktifkan CSRF dan sertakan token di setiap form.
        <br />
        4. ✅ Hash password dengan <code>password_hash()</code>.
        <br />
        5. ✅ Validasi semua input di sisi server.
        <br />
        6. ✅ Set <code>CI_ENVIRONMENT = production</code> di server live.
      </InfoBox>
    </>
  );
}
