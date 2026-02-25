import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function FormValidasiCi4() {
  return (
    <>
      <h1>Form &amp; Validasi di CI4</h1>
      <p>
        Validasi input adalah <strong>garis pertahanan pertama</strong> dari
        aplikasi web. Tanpa validasi, seorang hacker bisa menyisipkan script
        jahat, mengosongkan tabel database, atau mengacaukan seluruh sistem. CI4
        menyediakan sistem validasi yang sangat kuat dan mudah digunakan.
      </p>

      <h2>1. Membuat Form HTML</h2>
      <p>
        Form CI4 menggunakan View biasa, tapi dengan beberapa fitur khusus:
        token CSRF untuk keamanan, fungsi <code>old()</code> untuk mengembalikan
        input jika validasi gagal, dan flash message untuk menampilkan error:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<!-- File: app/Views/produk/form.php -->
<!DOCTYPE html>
<html>
<head><title>Tambah Produk</title></head>
<body>
    <h1>Tambah Produk Baru</h1>

    <!-- Tampilkan pesan error validasi -->
    <?php if (session()->getFlashdata('errors')): ?>
        <div style="color:red; border:1px solid red; padding:10px; margin:10px 0;">
            <ul>
            <?php foreach (session()->getFlashdata('errors') as $err): ?>
                <li><?= esc($err) ?></li>
            <?php endforeach; ?>
            </ul>
        </div>
    <?php endif; ?>

    <form action="/produk/simpan" method="POST">
        <?= csrf_field() ?> <!-- ← TOKEN CSRF WAJIB! Cegah serangan CSRF -->

        <label>Nama Produk:</label><br>
        <input type="text" name="nama"
               value="<?= old('nama') ?>"><br><br>
               <!-- old('nama') = mengembalikan input sebelumnya jika validasi gagal -->

        <label>Harga (Rp):</label><br>
        <input type="number" name="harga"
               value="<?= old('harga') ?>"><br><br>

        <label>Stok:</label><br>
        <input type="number" name="stok"
               value="<?= old('stok') ?>"><br><br>

        <button type="submit">💾 Simpan Produk</button>
    </form>
</body>
</html>`}
      />

      <InfoBox type="warning" title="csrf_field() itu WAJIB!">
        Token CSRF (Cross-Site Request Forgery) melindungi form dari serangan di
        mana website jahat mengirim form ke server-mu atas nama user yang sedang
        login. CI4 mengaktifkan proteksi CSRF secara default — jika form-mu
        tidak menyertakan token, request akan ditolak dengan error 403!
      </InfoBox>

      <h2>2. Validasi di Controller</h2>
      <p>
        CI4 menyediakan dua cara validasi: langsung di Controller menggunakan{" "}
        <code>$this-&gt;validate()</code>, atau melalui Rules di Model.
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
    // Tampilkan form
    public function create()
    {
        return view('produk/form');
    }

    // Proses dan validasi form
    public function simpan()
    {
        // Definisikan aturan validasi
        $rules = [
            'nama' => [
                'label'  => 'Nama Produk',
                'rules'  => 'required|min_length[3]|max_length[255]',
                'errors' => [
                    'required'   => '{field} wajib diisi, jangan dikosongkan!',
                    'min_length' => '{field} minimal {param} karakter ya.',
                ],
            ],
            'harga' => [
                'label'  => 'Harga',
                'rules'  => 'required|numeric|greater_than[0]',
                'errors' => [
                    'greater_than' => '{field} harus lebih dari Rp 0.',
                ],
            ],
            'stok' => [
                'label'  => 'Stok',
                'rules'  => 'required|integer|greater_than_equal_to[0]',
            ],
        ];

        // Jalankan validasi!
        if (!$this->validate($rules)) {
            // GAGAL — kembali ke form dengan pesan error
            return redirect()->back()
                             ->withInput()  // Kembalikan input user
                             ->with('errors', $this->validator->getErrors());
        }

        // LOLOS — simpan ke database
        $model = new ProdukModel();
        $model->save([
            'nama'  => $this->request->getPost('nama'),
            'harga' => $this->request->getPost('harga'),
            'stok'  => $this->request->getPost('stok'),
        ]);

        return redirect()->to('/produk')
                         ->with('sukses', '✅ Produk berhasil ditambahkan!');
    }
}`}
      />

      <h2>3. Daftar Rule Validasi Populer</h2>
      <p>
        CI4 menyediakan puluhan rule validasi bawaan. Berikut referensi rule
        yang paling sering digunakan sehari-hari:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`┌─────────────────────────┬────────────────────────────────────────┐
│ Rule                    │ Keterangan                             │
├─────────────────────────┼────────────────────────────────────────┤
│ required                │ Wajib diisi                            │
│ min_length[5]           │ Minimal 5 karakter                     │
│ max_length[100]         │ Maksimal 100 karakter                  │
│ numeric                 │ Harus angka                            │
│ integer                 │ Harus bilangan bulat                   │
│ valid_email             │ Format email valid                     │
│ is_unique[users.email]  │ Tidak boleh duplikat di tabel users    │
│ matches[password_conf]  │ Harus sama dengan field lain           │
│ uploaded[foto]          │ File wajib diupload                    │
│ max_size[foto,2048]     │ Ukuran file maks 2MB                   │
│ mime_in[foto,image/jpg] │ Tipe file harus JPG                    │
│ greater_than[0]         │ Harus lebih besar dari 0               │
│ alpha_numeric_space     │ Huruf, angka, dan spasi saja           │
└─────────────────────────┴────────────────────────────────────────┘`}
      />

      <h2>4. Upload File</h2>
      <p>
        Menangani upload file di CI4 sangat mudah. Framework menyediakan
        validasi file bawaan (ukuran, tipe MIME) dan method untuk memindahkan
        file ke folder tujuan dengan nama unik:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// Validasi & upload file gambar produk
public function uploadGambar()
{
    $rules = [
        'gambar' => [
            'label' => 'Foto Produk',
            'rules' => 'uploaded[gambar]|max_size[gambar,2048]|is_image[gambar]|mime_in[gambar,image/jpg,image/jpeg,image/png]',
        ],
    ];

    if (!$this->validate($rules)) {
        return redirect()->back()->with('errors', $this->validator->getErrors());
    }

    // Ambil file yang diupload
    $file = $this->request->getFile('gambar');

    // Generate nama unik agar tidak terjadi tabrakan nama file
    $namaFile = $file->getRandomName(); // contoh: 1705312800_a1b2c3d4.jpg

    // Pindahkan ke folder public/uploads
    $file->move('uploads/produk', $namaFile);

    // Simpan nama file ke database
    $model = new ProdukModel();
    $model->save([
        'nama'   => $this->request->getPost('nama'),
        'gambar' => $namaFile,
    ]);

    return redirect()->to('/produk')->with('sukses', 'Produk berhasil diupload!');
}`}
      />

      <InfoBox type="tip" title="Jangan Pernah Percaya Input User!">
        Selalu validasi di sisi <strong>server</strong>, bukan hanya di frontend
        (HTML5 required atau JavaScript). Validasi frontend bisa dilewati dengan
        mudah menggunakan DevTools browser. Validasi server adalah benteng
        terakhir keamanan datamu!
      </InfoBox>
    </>
  );
}
