import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function Ddl() {
  return (
    <>
      <h1>DDL — Data Definition Language</h1>
      <p>
        DDL adalah perintah SQL untuk menentukan <strong>struktur</strong>{" "}
        database — membuat, mengubah, dan menghapus tabel. Anggap saja DDL
        seperti arsitek yang merancang denah dan pondasi rumah sebelum
        penghuninya (data) masuk.
      </p>

      <h2>1. CREATE DATABASE &amp; TABLE</h2>
      <p>
        Perintah <code>CREATE</code> digunakan untuk membangun database dan
        tabel dari nol. Perhatikan bagaimana kita menentukan nama kolom, tipe
        data, dan aturan (constraint) pada setiap kolom:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Membuat Database baru
CREATE DATABASE toko_online;

-- Gunakan database tersebut
USE toko_online;

-- Membuat Tabel "kategori"
CREATE TABLE kategori (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  nama        VARCHAR(100) NOT NULL,
  deskripsi   TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Membuat Tabel "produk" dengan Foreign Key
CREATE TABLE produk (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  nama         VARCHAR(255) NOT NULL,
  harga        INT UNSIGNED NOT NULL DEFAULT 0,
  stok         INT UNSIGNED NOT NULL DEFAULT 0,
  kategori_id  INT,
  gambar       VARCHAR(255),
  aktif        BOOLEAN DEFAULT TRUE,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  -- Foreign Key: kategori_id merujuk ke tabel kategori
  FOREIGN KEY (kategori_id) REFERENCES kategori(id)
    ON DELETE SET NULL    -- Jika kategori dihapus, set NULL
    ON UPDATE CASCADE     -- Jika id kategori berubah, ikut berubah
);`}
      />

      <h2>2. Tipe Data SQL Penting</h2>
      <p>
        Memilih tipe data yang tepat sangat penting — tipe yang salah bisa
        menyebabkan bug halus atau pemborosan ruang penyimpanan. Berikut
        referensi lengkap tipe data yang paling sering dipakai:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`
┌──────────────────┬─────────────────────────────────────────────┐
│ Tipe Data        │ Keterangan & Contoh                         │
├──────────────────┼─────────────────────────────────────────────┤
│ INT              │ Bilangan bulat (-2M sampai +2M)             │
│ BIGINT           │ Bilangan bulat sangat besar (ID, timestamp) │
│ FLOAT / DOUBLE   │ Desimal (harga, koordinat)                  │
│ DECIMAL(10,2)    │ Desimal presisi tetap: 99999999.99          │
├──────────────────┼─────────────────────────────────────────────┤
│ VARCHAR(255)     │ Teks pendek (maks 255 karakter). Nama, email│
│ TEXT             │ Teks panjang (artikel, deskripsi)           │
│ CHAR(5)          │ Teks panjang tetap (kode pos: "12345")      │
├──────────────────┼─────────────────────────────────────────────┤
│ DATE             │ Tanggal saja: 2024-01-15                    │
│ TIME             │ Waktu saja: 14:30:00                        │
│ DATETIME         │ Tanggal + Waktu: 2024-01-15 14:30:00        │
│ TIMESTAMP        │ Mirip DATETIME + auto timezone              │
├──────────────────┼─────────────────────────────────────────────┤
│ BOOLEAN / TINYINT│ TRUE (1) atau FALSE (0)                     │
│ ENUM('a','b')    │ Pilihan tetap: ENUM('L','P')                │
│ JSON             │ Data JSON (MySQL 5.7+, PostgreSQL)          │
│ BLOB             │ Data biner (gambar, file — jarang dipakai)  │
└──────────────────┴─────────────────────────────────────────────┘`}
      />

      <h2>3. ALTER TABLE (Mengubah Struktur)</h2>
      <p>
        Setelah tabel dibuat, kamu mungkin perlu menambah kolom baru, mengubah
        tipe data, atau menambahkan index. Perintah <code>ALTER TABLE</code>{" "}
        memungkinkan perubahan struktur tanpa menghapus data yang sudah ada:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Menambah kolom baru
ALTER TABLE produk ADD COLUMN berat_gram INT DEFAULT 0;

-- Mengubah tipe data kolom
ALTER TABLE produk MODIFY COLUMN harga BIGINT UNSIGNED NOT NULL;

-- Mengganti nama kolom
ALTER TABLE produk CHANGE COLUMN gambar foto_url VARCHAR(500);

-- Menghapus kolom
ALTER TABLE produk DROP COLUMN berat_gram;

-- Menambah index (mempercepat pencarian!)
ALTER TABLE produk ADD INDEX idx_nama (nama);

-- Menambah UNIQUE constraint (tidak boleh duplikat)
ALTER TABLE produk ADD UNIQUE (nama);`}
      />

      <h2>4. DROP &amp; TRUNCATE (Menghapus)</h2>
      <p>
        Tiga perintah penghapus paling berbahaya di SQL — masing-masing dengan
        tingkat kerusakan yang berbeda. Pahami perbedaannya sebelum mengetik di
        terminal production:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- DROP TABLE — Menghapus TABEL beserta semua datanya (PERMANEN!)
DROP TABLE IF EXISTS produk;
-- ⚠️ HATI-HATI! Ini menghapus struktur tabel DAN semua data di dalamnya!

-- TRUNCATE — Mengosongkan SEMUA data tapi tabelnya tetap ada
TRUNCATE TABLE produk;
-- Semua baris dihapus, AUTO_INCREMENT reset ke 1

-- DROP DATABASE — Menghapus SELURUH database (SANGAT BERBAHAYA!)
DROP DATABASE IF EXISTS toko_online;
-- ☠️ NEVER DO THIS IN PRODUCTION!`}
      />

      <InfoBox type="warning" title="DROP dan TRUNCATE Tidak Bisa Di-Undo!">
        Perintah DDL seperti <code>DROP</code> dan <code>TRUNCATE</code>{" "}
        bersifat <strong>PERMANEN</strong>. Tidak ada tombol Ctrl+Z. Selalu
        backup database sebelum menjalankan perintah berbahaya ini!
        <br />
        <br />
        Di production, gunakan <strong>Migration</strong> dari framework
        (Laravel, CI4) agar perubahan struktur database terdokumentasi dan bisa
        di-rollback.
      </InfoBox>

      <h2>5. Constraint (Aturan Kolom)</h2>
      <p>
        Constraint memberi aturan pada kolom agar data yang masuk selalu valid.
        Ini adalah garis pertahanan pertama sebelum validasi di level aplikasi:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Constraint = aturan yang diterapkan pada kolom
CREATE TABLE users (
  id         INT PRIMARY KEY AUTO_INCREMENT,  -- PK: unik + auto naik
  username   VARCHAR(50) NOT NULL UNIQUE,     -- Wajib isi + tidak boleh duplikat
  email      VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  umur       INT CHECK (umur >= 17),          -- Harus >= 17 tahun
  role       ENUM('admin','user','moderator') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Penjelasan Constraint:
-- PRIMARY KEY  → Identitas unik setiap baris (wajib ada 1 per tabel!)
-- NOT NULL     → Kolom tidak boleh kosong
-- UNIQUE       → Nilai tidak boleh duplikat di seluruh tabel
-- DEFAULT      → Nilai otomatis jika tidak diisi
-- CHECK        → Validasi kondisi (MySQL 8.0+)
-- FOREIGN KEY  → Penghubung ke tabel lain (sudah dibahas di atas)`}
      />

      <InfoBox type="tip" title="Best Practice Desain Tabel">
        1. Selalu pakai <code>id INT PRIMARY KEY AUTO_INCREMENT</code> sebagai
        PK.
        <br />
        2. Tambahkan <code>created_at</code> dan <code>updated_at</code> di
        setiap tabel.
        <br />
        3. Gunakan <code>VARCHAR</code> dengan panjang yang masuk akal (jangan
        selalu 255).
        <br />
        4. Untuk mata uang, gunakan <code>DECIMAL(15,2)</code> atau simpan dalam
        satuan terkecil (rupiah = INT).
      </InfoBox>
    </>
  );
}
