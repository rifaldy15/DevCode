import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function NormalisasiSkema() {
  return (
    <>
      <h1>Normalisasi &amp; Desain Skema Database</h1>
      <p>
        Perancangan database yang buruk akan membuatmu menanggung hutang teknis
        seumur hidup project. <strong>Normalisasi</strong> adalah proses
        menyusun tabel-tabel agar data tidak duplikat, tidak anomali saat
        update/delete, dan mudah dipelihara. Ini adalah ilmu arsitektur yang
        membedakan developer junior dan senior.
      </p>

      <h2>1. Masalah Tanpa Normalisasi</h2>
      <p>
        Apa yang terjadi jika kamu memasukkan semua informasi ke dalam satu
        tabel raksasa? Tabel ini memang terlihat "sederhana", tapi menyimpan
        banyak masalah tersembunyi yang disebut <strong>anomali</strong>:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`❌ TABEL TIDAK DINORMALISASI (Satu tabel raksasa):
┌─────┬──────────┬──────────┬───────────────┬──────────┬───────────┐
│ id  │ produk   │ harga    │ kategori      │ supplier │ kota_sup  │
├─────┼──────────┼──────────┼───────────────┼──────────┼───────────┤
│  1  │ Laptop A │ 15000000 │ Elektronik    │ PT ABC   │ Jakarta   │
│  2  │ Mouse B  │ 350000   │ Elektronik    │ PT ABC   │ Jakarta   │
│  3  │ Baju C   │ 250000   │ Fashion       │ CV XYZ   │ Bandung   │
│  4  │ Laptop D │ 12000000 │ Elektronik    │ PT ABC   │ Jakarta   │
└─────┴──────────┴──────────┴───────────────┴──────────┴───────────┘

Masalah:
🔴 DUPLIKASI: "Elektronik", "PT ABC", "Jakarta" ditulis berulang-ulang!
🔴 UPDATE ANOMALY: Jika PT ABC pindah ke Surabaya, harus update 3 baris!
🔴 DELETE ANOMALY: Jika Baju C dihapus, info CV XYZ ikut hilang!
🔴 INSERT ANOMALY: Tidak bisa simpan supplier baru jika belum ada produk!`}
      />

      <h2>2. Bentuk Normal (NF)</h2>
      <h3>1NF — First Normal Form</h3>
      <p>
        Aturan: Setiap kolom hanya boleh berisi <strong>satu nilai</strong>.
        Tidak boleh ada list/array di dalam satu kolom.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`❌ Melanggar 1NF:
┌─────┬──────────┬──────────────────────┐
│ id  │ nama     │ telepon              │
├─────┼──────────┼──────────────────────┤
│  1  │ Budi     │ 0812, 0856, 0878     │  ← Banyak nilai dalam 1 kolom!
└─────┴──────────┴──────────────────────┘

✅ Memenuhi 1NF (pisahkan ke tabel terpisah):
Tabel users:              Tabel user_phones:
┌─────┬──────────┐        ┌─────┬─────────┬──────────────┐
│ id  │ nama     │        │ id  │ user_id │ telepon      │
├─────┼──────────┤        ├─────┼─────────┼──────────────┤
│  1  │ Budi     │        │  1  │    1    │ 0812xxxxxxx  │
└─────┴──────────┘        │  2  │    1    │ 0856xxxxxxx  │
                          │  3  │    1    │ 0878xxxxxxx  │
                          └─────┴─────────┴──────────────┘`}
      />

      <h3>2NF — Second Normal Form</h3>
      <p>
        Aturan: Memenuhi 1NF + Semua kolom non-kunci harus bergantung sepenuhnya
        pada <strong>seluruh</strong> Primary Key (bukan hanya sebagian).
      </p>

      <h3>3NF — Third Normal Form</h3>
      <p>
        Aturan: Memenuhi 2NF + Tidak boleh ada kolom non-kunci yang bergantung
        pada kolom non-kunci lainnya (<em>transitive dependency</em>).
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`❌ Melanggar 3NF (supplier & kota di tabel produk):
produk.kota_supplier bergantung pada produk.supplier_id, BUKAN pada produk.id!

✅ Memenuhi 3NF — Pecah menjadi 3 tabel:

Tabel kategori:          Tabel supplier:
┌────┬────────────┐      ┌────┬────────┬─────────┐
│ id │ nama       │      │ id │ nama   │ kota    │
├────┼────────────┤      ├────┼────────┼─────────┤
│  1 │ Elektronik │      │  1 │ PT ABC │ Jakarta │
│  2 │ Fashion    │      │  2 │ CV XYZ │ Bandung │
└────┴────────────┘      └────┴────────┴─────────┘

Tabel produk:
┌────┬──────────┬────────┬─────────────┬─────────────┐
│ id │ nama     │ harga  │ kategori_id │ supplier_id │
├────┼──────────┼────────┼─────────────┼─────────────┤
│  1 │ Laptop A │  15jt  │      1      │      1      │
│  2 │ Mouse B  │ 350rb  │      1      │      1      │
│  3 │ Baju C   │ 250rb  │      2      │      2      │
└────┴──────────┴────────┴─────────────┴─────────────┘
✅ Tidak ada duplikasi! Update supplier cukup di 1 tempat!`}
      />

      <h2>3. ERD (Entity Relationship Diagram)</h2>
      <p>
        ERD adalah peta visual yang menggambarkan semua tabel dan relasinya. Ini
        adalah amunisi utama saat meeting teknis dengan tim.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`Contoh ERD Toko Online Sederhana:

┌──────────┐     ┌──────────┐     ┌──────────────┐     ┌──────────┐
│  users   │────<│  orders  │────<│ order_items   │>────│  produk  │
│──────────│ 1:N │──────────│ 1:N │──────────────│ N:1  │──────────│
│ id (PK)  │     │ id (PK)  │     │ id (PK)      │     │ id (PK)  │
│ nama     │     │ user_id  │     │ order_id (FK)│     │ nama     │
│ email    │     │ total    │     │ produk_id(FK)│     │ harga    │
│ password │     │ status   │     │ jumlah       │     │ stok     │
└──────────┘     │ alamat   │     │ harga_beli   │     │ kate_id  │
                 └──────────┘     └──────────────┘     └────┬─────┘
                                                            │ N:1
                                                       ┌────┴─────┐
                                                       │ kategori │
                                                       │──────────│
                                                       │ id (PK)  │
                                                       │ nama     │
                                                       └──────────┘`}
      />

      <h2>4. Implementasi Skema Lengkap</h2>
      <p>
        Sekarang mari implementasikan ERD di atas menjadi kode SQL yang siap
        dieksekusi. Perhatikan penggunaan Foreign Key, tipe data, dan constraint
        pada setiap tabel:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Implementasi ERD di atas menjadi SQL

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE kategori (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE produk (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(255) NOT NULL,
  harga INT UNSIGNED NOT NULL,
  stok INT UNSIGNED NOT NULL DEFAULT 0,
  kategori_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (kategori_id) REFERENCES kategori(id) ON DELETE SET NULL
);

CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  total INT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('pending','diproses','dikirim','selesai','batal') DEFAULT 'pending',
  alamat TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  produk_id INT NOT NULL,
  jumlah INT UNSIGNED NOT NULL DEFAULT 1,
  harga_saat_beli INT UNSIGNED NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (produk_id) REFERENCES produk(id)
);`}
      />

      <InfoBox type="tip" title="Best Practice Desain Database">
        1. Normalisasi minimal sampai <strong>3NF</strong> untuk menghindari
        anomali.
        <br />
        2. Selalu buat <strong>ERD dulu</strong> sebelum menulis SQL.
        <br />
        3. Gunakan <strong>naming convention</strong> yang konsisten
        (snake_case, singular/plural).
        <br />
        4. Simpan <code>harga_saat_beli</code> di tabel order_items, bukan
        referensi ke produk — karena harga bisa berubah!
        <br />
        5. Gunakan <strong>Migration</strong> dari framework untuk versi kontrol
        skema.
      </InfoBox>
    </>
  );
}
