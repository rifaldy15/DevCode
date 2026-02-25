import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function PengenalanRdbms() {
  return (
    <>
      <h1>Pengenalan RDBMS (Relational Database)</h1>
      <p>
        Sebelum kamu belajar framework backend seperti Laravel atau CodeIgniter,
        ada satu ilmu fundamental yang <strong>wajib</strong> kamu kuasai
        terlebih dahulu: <strong>Database</strong>. Tanpa memahami database,
        kamu seperti koki yang tidak tahu cara menyimpan bahan makanan — semua
        masakan akan basi dan berantakan!
      </p>

      <h2>1. Apa itu Database?</h2>
      <p>
        Database adalah <strong>gudang penyimpanan data terstruktur</strong>.
        Berbeda dengan file teks biasa, database dirancang untuk menyimpan,
        mengambil, mengubah, dan menghapus jutaan data secara{" "}
        <strong>cepat, aman, dan terorganisir</strong>.
      </p>

      <h2>2. RDBMS — Relational Database Management System</h2>
      <p>
        RDBMS adalah jenis database yang paling populer di dunia. Data disimpan
        dalam bentuk <strong>tabel</strong> (seperti spreadsheet Excel) yang
        saling terhubung (berelasi) satu sama lain.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`Contoh Tabel "users" di Database:
┌─────┬──────────────┬─────────────────────┬──────────┐
│ id  │ nama         │ email               │ role     │
├─────┼──────────────┼─────────────────────┼──────────┤
│  1  │ Ahmad Fauzi  │ ahmad@mail.com      │ admin    │
│  2  │ Siti Rahma   │ siti@mail.com       │ user     │
│  3  │ Budi Santoso │ budi@mail.com       │ user     │
└─────┴──────────────┴─────────────────────┴──────────┘

Istilah penting:
• Tabel    = Kumpulan data sejenis (seperti Sheet di Excel)
• Kolom    = Jenis informasi (nama, email, role)
• Baris    = Satu record/data lengkap (1 user)
• Primary Key (PK) = ID unik setiap baris (tidak boleh duplikat!)
• Foreign Key (FK) = Kolom penghubung antar tabel`}
      />

      <h2>3. Software RDBMS Populer</h2>
      <p>
        Ada banyak pilihan RDBMS di pasaran. Masing-masing punya keunggulan dan
        ekosistem yang berbeda. Berikut perbandingannya:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`
┌─────────────────┬──────────────────────────────────────────────┐
│ RDBMS           │ Keterangan                                   │
├─────────────────┼──────────────────────────────────────────────┤
│ MySQL           │ Paling populer, gratis! Dipakai WordPress,   │
│                 │ Facebook awal, & 95% web hosting Indonesia.  │
├─────────────────┼──────────────────────────────────────────────┤
│ PostgreSQL      │ Lebih canggih & ketat. Favorit startup modern│
│                 │ (Tokopedia, Gojek). Support JSON & Geospatial│
├─────────────────┼──────────────────────────────────────────────┤
│ MariaDB         │ Fork (cabang) MySQL yang lebih cepat & bebas.│
│                 │ Pengganti MySQL di banyak distro Linux.      │
├─────────────────┼──────────────────────────────────────────────┤
│ SQLite          │ Database file tunggal (1 file .db). Super    │
│                 │ ringan! Dipakai di Android, iOS, dan testing.│
├─────────────────┼──────────────────────────────────────────────┤
│ SQL Server      │ Milik Microsoft. Dipakai di enterprise &     │
│                 │ perusahaan besar berbasis .NET.              │
└─────────────────┴──────────────────────────────────────────────┘`}
      />

      <h2>4. SQL — Bahasa Pemrograman Database</h2>
      <p>
        <strong>SQL (Structured Query Language)</strong> adalah bahasa universal
        untuk berkomunikasi dengan semua jenis RDBMS. Mau pakai MySQL,
        PostgreSQL, atau SQLite — semuanya mengerti SQL!
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- SQL terbagi menjadi beberapa kategori:

-- 1. DDL (Data Definition Language) — Mendefinisikan STRUKTUR
CREATE TABLE produk (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(255),
  harga INT
);

-- 2. DML (Data Manipulation Language) — Memanipulasi DATA
INSERT INTO produk (nama, harga) VALUES ('Laptop', 15000000);
SELECT * FROM produk WHERE harga > 1000000;
UPDATE produk SET harga = 14000000 WHERE id = 1;
DELETE FROM produk WHERE id = 1;

-- 3. DCL (Data Control Language) — Mengatur HAK AKSES
GRANT SELECT ON produk TO 'kasir'@'localhost';
REVOKE DELETE ON produk FROM 'kasir'@'localhost';`}
      />

      <h2>5. Tools untuk Belajar</h2>
      <ul>
        <li>
          <strong>phpMyAdmin</strong> — Antarmuka web untuk MySQL/MariaDB (sudah
          termasuk di XAMPP). Sangat mudah untuk pemula.
        </li>
        <li>
          <strong>DBeaver</strong> — Aplikasi desktop gratis untuk semua jenis
          database. Tampilan modern dan powerful.
        </li>
        <li>
          <strong>MySQL Workbench</strong> — Tool resmi dari Oracle untuk MySQL.
          Bisa membuat ERD (diagram relasi) secara visual.
        </li>
        <li>
          <strong>TablePlus</strong> — Tool modern dan ringan (gratis terbatas).
          Favorit developer profesional.
        </li>
      </ul>

      <InfoBox type="info" title="Mengapa Belajar Database Dulu?">
        Hampir semua framework backend (Laravel, CodeIgniter, Django, Express)
        pada akhirnya hanya melakukan 4 hal:{" "}
        <strong>CREATE, READ, UPDATE, DELETE</strong> data ke database. Jika
        kamu tidak paham cara kerja database, kamu hanya akan copy-paste kode
        framework tanpa mengerti apa yang terjadi di balik layar. Pahami fondasi
        database dulu, maka belajar framework backend akan terasa 10x lebih
        mudah!
      </InfoBox>
    </>
  );
}
