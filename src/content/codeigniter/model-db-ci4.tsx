import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ModelDbCi4() {
  return (
    <>
      <h1>Model &amp; Database di CI4</h1>
      <p>
        CodeIgniter 4 merombak total cara berinteraksi dengan database. Sekarang
        kamu punya <strong>Model Class</strong> yang powerful dengan fitur
        bawaan CRUD, validasi, timestamps otomatis, dan{" "}
        <strong>Database Migration</strong> untuk mengontrol versi skema
        database layaknya Git!
      </p>

      <h2>1. Migration (Versi Kontrol Database)</h2>
      <p>
        Daripada membuat tabel manual di phpMyAdmin, CI4 menyediakan Migration —
        file PHP yang mendefinisikan struktur tabel. Ini memungkinkan seluruh
        tim developer punya skema database yang identik.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Generate file migration baru
php spark make:migration CreateProdukTable

# Hasilnya: app/Database/Migrations/2024-01-15-120000_CreateProdukTable.php`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Database/Migrations/2024-xx-xx_CreateProdukTable.php
namespace App\\Database\\Migrations;
use CodeIgniter\\Database\\Migration;

class CreateProdukTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => [
                'type'           => 'INT',
                'constraint'     => 11,
                'unsigned'       => true,
                'auto_increment' => true,
            ],
            'nama' => [
                'type'       => 'VARCHAR',
                'constraint' => 255,
            ],
            'harga' => [
                'type'       => 'INT',
                'constraint' => 11,
                'unsigned'   => true,
            ],
            'stok' => [
                'type'       => 'INT',
                'constraint' => 11,
                'default'    => 0,
            ],
            'created_at' => [
                'type' => 'DATETIME',
                'null' => true,
            ],
            'updated_at' => [
                'type' => 'DATETIME',
                'null' => true,
            ],
        ]);

        $this->forge->addKey('id', true); // Primary Key
        $this->forge->createTable('produk');
    }

    public function down()
    {
        // Rollback — hapus tabel jika migration di-revert
        $this->forge->dropTable('produk');
    }
}`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Jalankan semua migration (buat tabelnya!)
php spark migrate

# Rollback migration terakhir
php spark migrate:rollback

# Lihat status migration
php spark migrate:status`}
      />

      <h2>2. Seeder (Data Dummy Otomatis)</h2>
      <p>
        Seeder memungkinkanmu mengisi tabel dengan data percobaan secara
        otomatis. Ini sangat berguna untuk development dan testing—tidak perlu
        insert manual satu per satu lewat phpMyAdmin:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Generate Seeder
php spark make:seeder ProdukSeeder`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Database/Seeds/ProdukSeeder.php
namespace App\\Database\\Seeds;
use CodeIgniter\\Database\\Seeder;

class ProdukSeeder extends Seeder
{
    public function run()
    {
        $data = [
            ['nama' => 'Laptop Gaming ASUS',  'harga' => 15000000, 'stok' => 10],
            ['nama' => 'Mouse Logitech',      'harga' => 350000,   'stok' => 50],
            ['nama' => 'Keyboard Mechanical',  'harga' => 750000,   'stok' => 25],
            ['nama' => 'Monitor 27 inch',      'harga' => 4500000,  'stok' => 8],
        ];

        // Masukkan semua data sekaligus!
        $this->db->table('produk')->insertBatch($data);
    }
}

// Jalankan: php spark db:seed ProdukSeeder`}
      />

      <h2>3. Model CI4 (CRUD Otomatis!)</h2>
      <p>
        Model di CI4 secara default sudah dilengkapi method <code>find()</code>,{" "}
        <code>findAll()</code>, <code>insert()</code>, <code>update()</code>,{" "}
        <code>delete()</code> — tanpa menulis query SQL manual!
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="bash"
        initialCode={`# Generate Model
php spark make:model ProdukModel`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="php"
        initialCode={`<?php
// File: app/Models/ProdukModel.php
namespace App\\Models;
use CodeIgniter\\Model;

class ProdukModel extends Model
{
    protected $table         = 'produk';        // Nama tabel
    protected $primaryKey    = 'id';
    protected $useTimestamps = true;            // Auto isi created_at & updated_at
    protected $allowedFields = ['nama', 'harga', 'stok']; // Kolom yang boleh diisi

    // Validasi bawaan Model (opsional tapi disarankan!)
    protected $validationRules = [
        'nama'  => 'required|min_length[3]|max_length[255]',
        'harga' => 'required|numeric|greater_than[0]',
        'stok'  => 'required|integer|greater_than_equal_to[0]',
    ];

    protected $validationMessages = [
        'nama' => [
            'required'   => 'Nama produk wajib diisi!',
            'min_length' => 'Nama produk minimal 3 karakter.',
        ],
    ];
}`}
      />

      <h2>4. Menggunakan Model di Controller</h2>
      <p>
        Setelah Model terdefinisi, berikut cara menggunakannya di Controller
        untuk operasi CRUD lengkap. Perhatikan betapa ringkasnya kode—semua
        validasi dan timestamps ditangani otomatis oleh Model:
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
    public function index()
    {
        $model = new ProdukModel();

        $data = [
            'judul'  => 'Daftar Produk',
            'produk' => $model->findAll(), // SELECT * FROM produk
        ];
        return view('produk/index', $data);
    }

    public function detail($id)
    {
        $model = new ProdukModel();
        $produk = $model->find($id); // SELECT * FROM produk WHERE id = ?

        if (!$produk) {
            throw new \\CodeIgniter\\Exceptions\\PageNotFoundException("Produk #$id tidak ditemukan");
        }
        return view('produk/detail', ['produk' => $produk]);
    }

    public function simpan()
    {
        $model = new ProdukModel();

        // Insert data — validasi otomatis berdasarkan rules di Model!
        if (!$model->save($this->request->getPost())) {
            // Validasi gagal, kembali dengan error
            return redirect()->back()->withInput()
                             ->with('errors', $model->errors());
        }

        return redirect()->to('/produk')
                         ->with('sukses', 'Produk berhasil disimpan!');
    }

    public function hapus($id)
    {
        $model = new ProdukModel();
        $model->delete($id); // DELETE FROM produk WHERE id = ?

        return redirect()->to('/produk')
                         ->with('sukses', 'Produk berhasil dihapus!');
    }
}`}
      />

      <InfoBox type="tip" title="Query Builder untuk Query Kompleks">
        Untuk query yang lebih rumit, gunakan Query Builder:{" "}
        <code>{`$model->where('harga >', 1000000)->orderBy('nama', 'ASC')->findAll(10)`}</code>
        . Ini menghasilkan query:{" "}
        <code>
          SELECT * FROM produk WHERE harga {">"} 1000000 ORDER BY nama ASC LIMIT
          10
        </code>
        .
      </InfoBox>
    </>
  );
}
