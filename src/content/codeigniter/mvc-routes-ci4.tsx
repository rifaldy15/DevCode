import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function MvcRoutesCi4() {
  return (
    <>
      <h1>MVC Pattern &amp; Routing di CI4</h1>
      <p>
        Arsitektur <strong>Model-View-Controller (MVC)</strong> masih menjadi
        pondasi utama CodeIgniter 4. Bedanya, CI4 kini menggunakan{" "}
        <strong>Namespace</strong> modern, <strong>type-safe routing</strong>,
        dan <strong>CLI generator</strong> agar lebih terstruktur dan aman.
      </p>

      <h2>1. Alur MVC di CI4</h2>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`                   Request dari Browser
                          │
                          ▼
                   ┌─────────────┐
                   │   Routes    │  → Menentukan Controller mana yang dipanggil
                   └──────┬──────┘
                          │
                          ▼
                   ┌─────────────┐
                   │ Controller  │  → Menerima input, proses logika
                   └──────┬──────┘
                     ┌────┴────┐
                     ▼         ▼
              ┌──────────┐ ┌──────────┐
              │  Model   │ │   View   │
              │(Database)│ │  (HTML)  │
              └──────────┘ └──────────┘`}
      />

      <h2>2. Controller Modern CI4</h2>
      <p>
        Di CI4, Controller menggunakan Namespace dan bisa di-generate otomatis
        menggunakan <code>php spark</code>:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Generate Controller baru otomatis!
php spark make:controller Produk

# Hasilnya: app/Controllers/Produk.php`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Controllers/Produk.php
namespace App\\Controllers; // ← Namespace modern! (Wajib di CI4)

class Produk extends BaseController
{
    // Tampilkan daftar semua produk
    public function index()
    {
        $data = [
            'judul' => 'Daftar Produk Toko Online',
            'produk' => [
                ['nama' => 'Laptop Gaming', 'harga' => 15000000],
                ['nama' => 'Mouse Wireless', 'harga' => 350000],
            ]
        ];

        return view('produk/index', $data);
    }

    // Tampilkan detail 1 produk
    public function detail($id)
    {
        return view('produk/detail', ['id' => $id]);
    }

    // Proses simpan produk baru
    public function simpan()
    {
        $nama = $this->request->getPost('nama');
        $harga = $this->request->getPost('harga');

        // ... simpan ke database via Model
        return redirect()->to('/produk')->with('sukses', 'Produk berhasil ditambahkan!');
    }
}`}
      />

      <h2>3. Routing CI4 (Canggih!)</h2>
      <p>
        Routing di CI4 jauh lebih powerful dari CI3. Kamu bisa mengatur HTTP
        method, grouping, dan filter di satu file konfigurasi:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Config/Routes.php
use CodeIgniter\\Router\\RouteCollection;

/** @var RouteCollection $routes */

// Route dasar — GET /produk memanggil Produk::index()
$routes->get('/produk', 'Produk::index');

// Route dengan parameter — /produk/detail/5
$routes->get('/produk/detail/(:num)', 'Produk::detail/$1');

// Route khusus HTTP Method
$routes->post('/produk/simpan', 'Produk::simpan');
$routes->put('/produk/update/(:num)', 'Produk::update/$1');
$routes->delete('/produk/hapus/(:num)', 'Produk::hapus/$1');

// 🎯 Route Group — Mengelompokkan rute dengan prefix
$routes->group('admin', ['filter' => 'auth'], static function($routes) {
    $routes->get('dashboard', 'Admin\\Dashboard::index');
    $routes->get('users', 'Admin\\Users::index');
    $routes->get('settings', 'Admin\\Settings::index');
});

// Route Resource (CRUD Otomatis! Mirip Laravel Resource)
$routes->resource('api/produk', ['controller' => 'Api\\Produk']);
// Otomatis membuat: GET, POST, PUT, DELETE untuk /api/produk`}
      />

      <InfoBox type="info" title="(:num) vs (:segment) vs (:any)">
        <code>(:num)</code> — Hanya mencocokkan angka (1, 42, 999).
        <br />
        <code>(:segment)</code> — Mencocokkan satu segmen URL (tanpa slash).
        <br />
        <code>(:any)</code> — Mencocokkan apapun (hati-hati, bisa terlalu
        luas!).
        <br />
        <code>(:alpha)</code> — Hanya huruf alfabet.
      </InfoBox>

      <h2>4. View &amp; Passing Data</h2>
      <p>
        View di CI4 masih menggunakan file PHP murni, tapi kini bisa diatur
        dalam subfolder yang rapi:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<!-- File: app/Views/produk/index.php -->
<!DOCTYPE html>
<html>
<head>
    <title><?= esc($judul) ?></title>
</head>
<body>
    <h1><?= esc($judul) ?></h1>

    <!-- Tampilkan flash message sukses -->
    <?php if (session()->getFlashdata('sukses')): ?>
        <div class="alert-success">
            <?= session()->getFlashdata('sukses') ?>
        </div>
    <?php endif; ?>

    <table border="1">
        <tr><th>Nama</th><th>Harga</th></tr>
        <?php foreach ($produk as $item): ?>
        <tr>
            <td><?= esc($item['nama']) ?></td>
            <td>Rp <?= number_format($item['harga']) ?></td>
        </tr>
        <?php endforeach; ?>
    </table>
</body>
</html>

<!-- ⚠️ PENTING: Selalu gunakan esc() untuk mencegah serangan XSS! -->`}
      />

      <InfoBox type="tip" title="php spark routes — Lihat Semua Rute">
        Bingung sudah punya rute apa saja? Ketik <code>php spark routes</code>{" "}
        di terminal untuk melihat tabel lengkap semua rute yang terdaftar
        beserta Controller dan HTTP method-nya!
      </InfoBox>
    </>
  );
}
