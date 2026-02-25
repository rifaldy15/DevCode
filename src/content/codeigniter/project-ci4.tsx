import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ProjectCi4() {
  return (
    <>
      <h1>Project CRUD: Aplikasi Manajemen Produk CI4</h1>
      <p>
        Saatnya menggabungkan semua ilmu yang telah kamu pelajari dari Bab 1
        hingga Bab 5! Di project ini, kita akan membangun aplikasi{" "}
        <strong>Manajemen Produk</strong> lengkap dengan fitur: tampil daftar,
        tambah, edit, hapus, validasi, upload gambar, dan proteksi autentikasi.
      </p>

      <h2>1. Persiapan Project</h2>
      <p>
        Langkah pertama: buat project baru dan generate semua komponen yang
        dibutuhkan menggunakan CLI <code>spark</code>:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Buat project baru (jika belum ada)
composer create-project codeigniter4/appstarter crud-produk
cd crud-produk

# Generate komponen yang dibutuhkan
php spark make:migration CreateProdukTable
php spark make:model ProdukModel
php spark make:controller Produk
php spark make:filter Auth
php spark make:seeder ProdukSeeder

# Setup database
# 1. Buat database 'crud_produk' di phpMyAdmin
# 2. Edit file .env → atur koneksi database
# 3. Jalankan migration
php spark migrate
php spark db:seed ProdukSeeder`}
      />

      <h2>2. Routes Lengkap</h2>
      <p>
        Definisikan semua endpoint CRUD untuk produk. Route group memastikan
        semua halaman produk dilindungi filter autentikasi:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Config/Routes.php

// Halaman publik
$routes->get('/', 'Home::index');

// CRUD Produk (dilindungi filter auth)
$routes->group('produk', ['filter' => 'auth'], static function($routes) {
    $routes->get('/',          'Produk::index');      // Daftar
    $routes->get('create',     'Produk::create');     // Form tambah
    $routes->post('simpan',    'Produk::simpan');     // Proses tambah
    $routes->get('edit/(:num)','Produk::edit/$1');     // Form edit
    $routes->post('update/(:num)', 'Produk::update/$1'); // Proses edit
    $routes->get('hapus/(:num)', 'Produk::hapus/$1'); // Hapus
});`}
      />

      <h2>3. Controller CRUD Lengkap</h2>
      <p>
        Controller ini menangani semua operasi CRUD, termasuk pencarian produk,
        validasi input, dan feedback flash message ke user:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Controllers/Produk.php
namespace App\\Controllers;
use App\\Models\\ProdukModel;

class Produk extends BaseController
{
    protected $model;

    public function __construct()
    {
        $this->model = new ProdukModel();
    }

    // 📋 INDEX — Tampilkan daftar + pencarian
    public function index()
    {
        $keyword = $this->request->getGet('cari');

        if ($keyword) {
            $produk = $this->model->like('nama', $keyword)->findAll();
        } else {
            $produk = $this->model->orderBy('created_at', 'DESC')->findAll();
        }

        return view('produk/index', [
            'judul'   => 'Daftar Produk',
            'produk'  => $produk,
            'keyword' => $keyword,
        ]);
    }

    // ➕ CREATE — Tampilkan form tambah
    public function create()
    {
        return view('produk/form', [
            'judul' => 'Tambah Produk Baru',
            'produk' => null, // null = mode tambah
        ]);
    }

    // 💾 SIMPAN — Proses tambah baru
    public function simpan()
    {
        $rules = [
            'nama'  => 'required|min_length[3]',
            'harga' => 'required|numeric|greater_than[0]',
            'stok'  => 'required|integer',
        ];

        if (!$this->validate($rules)) {
            return redirect()->back()->withInput()
                             ->with('errors', $this->validator->getErrors());
        }

        $this->model->save($this->request->getPost());

        return redirect()->to('/produk')
                         ->with('sukses', '✅ Produk berhasil ditambahkan!');
    }

    // ✏️ EDIT — Tampilkan form edit
    public function edit($id)
    {
        $produk = $this->model->find($id);
        if (!$produk) throw new \\CodeIgniter\\Exceptions\\PageNotFoundException("Produk #$id tidak ditemukan");

        return view('produk/form', [
            'judul'  => 'Edit Produk',
            'produk' => $produk, // ada data = mode edit
        ]);
    }

    // 🔄 UPDATE — Proses update
    public function update($id)
    {
        $rules = [
            'nama'  => 'required|min_length[3]',
            'harga' => 'required|numeric|greater_than[0]',
            'stok'  => 'required|integer',
        ];

        if (!$this->validate($rules)) {
            return redirect()->back()->withInput()
                             ->with('errors', $this->validator->getErrors());
        }

        $this->model->update($id, $this->request->getPost());

        return redirect()->to('/produk')
                         ->with('sukses', '✅ Produk berhasil diperbarui!');
    }

    // 🗑️ HAPUS
    public function hapus($id)
    {
        $this->model->delete($id);
        return redirect()->to('/produk')
                         ->with('sukses', '🗑️ Produk berhasil dihapus!');
    }
}`}
      />

      <h2>4. View: Daftar Produk dengan Pencarian</h2>
      <p>
        View ini menampilkan tabel produk lengkap dengan fitur pencarian, flash
        message sukses, dan tombol aksi untuk edit/hapus:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<!-- File: app/Views/produk/index.php -->
<h1><?= esc($judul) ?></h1>

<?php if (session()->getFlashdata('sukses')): ?>
    <div style="background:#d4edda;padding:10px;border-radius:5px;margin:10px 0;">
        <?= session()->getFlashdata('sukses') ?>
    </div>
<?php endif; ?>

<!-- Pencarian -->
<form action="/produk" method="GET" style="margin:15px 0;">
    <input type="text" name="cari" placeholder="🔍 Cari produk..."
           value="<?= esc($keyword ?? '') ?>">
    <button type="submit">Cari</button>
    <a href="/produk/create" style="margin-left:10px;">➕ Tambah Produk</a>
</form>

<!-- Tabel Produk -->
<table border="1" cellpadding="8" cellspacing="0" width="100%">
    <tr>
        <th>No</th><th>Nama</th><th>Harga</th><th>Stok</th><th>Aksi</th>
    </tr>
    <?php foreach ($produk as $i => $item): ?>
    <tr>
        <td><?= $i + 1 ?></td>
        <td><?= esc($item['nama']) ?></td>
        <td>Rp <?= number_format($item['harga']) ?></td>
        <td><?= esc($item['stok']) ?></td>
        <td>
            <a href="/produk/edit/<?= $item['id'] ?>">✏️ Edit</a> |
            <a href="/produk/hapus/<?= $item['id'] ?>"
               onclick="return confirm('Yakin hapus produk ini?')">🗑️ Hapus</a>
        </td>
    </tr>
    <?php endforeach; ?>
</table>`}
      />

      <h2>5. View: Form Tambah &amp; Edit (Satu File!)</h2>
      <p>
        Trik efisien: satu file form digunakan untuk dua fungsi sekaligus. Jika
        variabel <code>$produk</code> berisi data, form bermode edit. Jika null,
        form bermode tambah baru:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<!-- File: app/Views/produk/form.php -->
<!-- Form ini dipakai untuk TAMBAH dan EDIT sekaligus! -->
<h1><?= esc($judul) ?></h1>

<?php if (session()->getFlashdata('errors')): ?>
    <div style="background:#f8d7da;padding:10px;border-radius:5px;color:red;">
        <ul>
        <?php foreach (session()->getFlashdata('errors') as $err): ?>
            <li><?= esc($err) ?></li>
        <?php endforeach; ?>
        </ul>
    </div>
<?php endif; ?>

<?php
  // Jika $produk ada → mode edit, jika null → mode tambah
  $action = $produk ? "/produk/update/{$produk['id']}" : "/produk/simpan";
?>

<form action="<?= $action ?>" method="POST">
    <?= csrf_field() ?>

    <label>Nama Produk:</label><br>
    <input type="text" name="nama"
           value="<?= old('nama', $produk['nama'] ?? '') ?>" required><br><br>

    <label>Harga (Rp):</label><br>
    <input type="number" name="harga"
           value="<?= old('harga', $produk['harga'] ?? '') ?>" required><br><br>

    <label>Stok:</label><br>
    <input type="number" name="stok"
           value="<?= old('stok', $produk['stok'] ?? '') ?>" required><br><br>

    <button type="submit">
        <?= $produk ? '🔄 Update Produk' : '💾 Simpan Produk' ?>
    </button>
    <a href="/produk" style="margin-left:10px;">← Kembali</a>
</form>`}
      />

      <InfoBox type="tip" title="Tantangan Tambahan!">
        Coba kembangkan project ini lebih lanjut:
        <br />
        1. Tambahkan fitur <strong>upload gambar produk</strong> (lihat Bab 4).
        <br />
        2. Tambahkan <strong>pagination</strong> menggunakan{" "}
        <code>$model-&gt;paginate(10)</code>.
        <br />
        3. Implementasikan <strong>soft delete</strong> agar produk yang dihapus
        bisa di-restore.
        <br />
        4. Buat halaman <strong>login/register</strong> dengan filter Auth
        (lihat Bab 5).
      </InfoBox>
    </>
  );
}
