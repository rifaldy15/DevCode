import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function RelasiJoin() {
  return (
    <>
      <h1>Relasi &amp; JOIN</h1>
      <p>
        Kekuatan terbesar <strong>Relational Database</strong> ada di namanya
        sendiri — <em>relasi</em>. Tabel-tabel yang saling terhubung
        memungkinkan kamu menyimpan data secara efisien tanpa duplikasi, lalu
        menggabungkannya kembali saat dibutuhkan menggunakan{" "}
        <strong>JOIN</strong>.
      </p>

      <h2>1. Jenis-Jenis Relasi</h2>
      <p>
        Ada tiga jenis relasi utama dalam database. Memahami ketiganya adalah
        kunci untuk mendesain skema yang efisien dan bebas duplikasi:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`1️⃣ ONE-TO-MANY (Satu ke Banyak) — Paling umum!
   Contoh: 1 Kategori memiliki BANYAK Produk
   ┌──────────┐       ┌──────────────────┐
   │ kategori │──────<│  produk          │
   │ id (PK)  │  1:N  │ id (PK)          │
   │ nama     │       │ nama             │
   └──────────┘       │ kategori_id (FK) │
                      └──────────────────┘

2️⃣ ONE-TO-ONE (Satu ke Satu)
   Contoh: 1 User punya 1 Profil Detail
   ┌──────────┐       ┌──────────────┐
   │  users   │──────│ user_profiles │
   │ id (PK)  │ 1:1  │ user_id (FK)  │
   └──────────┘      │ bio           │
                     │ avatar        │
                     └───────────────┘

3️⃣ MANY-TO-MANY (Banyak ke Banyak)
   Contoh: 1 Produk bisa ada di BANYAK Order, 1 Order bisa punya BANYAK Produk
   ┌──────────┐    ┌──────────────┐    ┌──────────┐
   │  produk  │───<│ order_items  │>───│  orders  │
   │ id (PK)  │    │ produk_id(FK)│    │ id (PK)  │
   └──────────┘    │ order_id (FK)│    └──────────┘
                   │ jumlah       │
                   └──────────────┘
   (Butuh TABEL PIVOT di tengah!)`}
      />

      <h2>2. Membuat Relasi dengan Foreign Key</h2>
      <p>
        Foreign Key (FK) adalah kolom yang <strong>menunjuk</strong> ke Primary
        Key tabel lain. Ia menjaga konsistensi data—kamu tidak bisa menambahkan
        produk dengan kategori yang tidak ada. Perhatikan juga opsi{" "}
        <code>ON DELETE</code> dan <code>ON UPDATE</code>:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Tabel induk
CREATE TABLE kategori (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL
);

-- Tabel anak — memiliki FK ke kategori
CREATE TABLE produk (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(255) NOT NULL,
  harga INT NOT NULL,
  kategori_id INT,
  FOREIGN KEY (kategori_id) REFERENCES kategori(id)
    ON DELETE SET NULL  -- Kategori dihapus → produk tetap ada, FK jadi NULL
    ON UPDATE CASCADE   -- ID kategori berubah → FK ikut update otomatis
);

-- Tabel pivot untuk relasi Many-to-Many
CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  produk_id INT NOT NULL,
  jumlah INT NOT NULL DEFAULT 1,
  harga_saat_beli INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE
);`}
      />

      <h2>3. JOIN — Menggabungkan Tabel</h2>
      <p>
        JOIN adalah perintah SQL untuk menggabungkan data dari dua tabel atau
        lebih berdasarkan kolom yang saling berhubungan. Ada tiga jenis JOIN
        utama—perbedaannya terletak pada data mana yang tetap ditampilkan
        meskipun tidak ada kecocokan:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- ============================================
-- INNER JOIN (Hanya data yang COCOK di kedua tabel)
-- ============================================
SELECT
  p.id,
  p.nama AS nama_produk,
  p.harga,
  k.nama AS nama_kategori
FROM produk p
INNER JOIN kategori k ON p.kategori_id = k.id;
-- Produk TANPA kategori TIDAK akan muncul!

-- ============================================
-- LEFT JOIN (Semua data tabel KIRI + yang cocok di kanan)
-- ============================================
SELECT
  p.nama AS produk,
  k.nama AS kategori
FROM produk p
LEFT JOIN kategori k ON p.kategori_id = k.id;
-- Semua produk muncul, meskipun kategori_id nya NULL
-- Kolom kategori akan berisi NULL jika tidak ada kecocokan

-- ============================================
-- RIGHT JOIN (Semua data tabel KANAN + yang cocok di kiri)
-- ============================================
SELECT
  k.nama AS kategori,
  COUNT(p.id) AS jumlah_produk
FROM produk p
RIGHT JOIN kategori k ON p.kategori_id = k.id
GROUP BY k.id;
-- Semua kategori muncul, termasuk yang belum punya produk (jumlah = 0)`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`Visualisasi JOIN:

INNER JOIN:        LEFT JOIN:         RIGHT JOIN:
  ┌───┬───┐         ┌───┬───┐         ┌───┬───┐
  │   │▓▓▓│         │▓▓▓│▓▓▓│         │   │▓▓▓│
  │ A │▓B▓│         │▓A▓│▓B▓│         │ A │▓B▓│
  │   │▓▓▓│         │▓▓▓│▓▓▓│         │   │▓▓▓│
  └───┴───┘         └───┴───┘         └───┴───┘
  Hanya irisan      Semua A +         Semua B +
                    irisan B          irisan A`}
      />

      <h2>4. JOIN Multi-Tabel</h2>
      <p>
        Di dunia nyata, kamu sering perlu menggabungkan 3 tabel atau lebih dalam
        satu query. Tekniknya sederhana: rangkaikan beberapa
        <code>JOIN</code> secara berurutan:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Menggabungkan 3+ tabel sekaligus
-- Tampilkan detail pesanan lengkap
SELECT
  o.id AS no_order,
  u.nama AS pelanggan,
  p.nama AS produk,
  oi.jumlah,
  oi.harga_saat_beli,
  (oi.jumlah * oi.harga_saat_beli) AS subtotal
FROM orders o
INNER JOIN users u ON o.user_id = u.id
INNER JOIN order_items oi ON o.id = oi.order_id
INNER JOIN produk p ON oi.produk_id = p.id
WHERE o.id = 42
ORDER BY p.nama;

-- Hasil:
-- no_order | pelanggan    | produk          | jumlah | subtotal
-- 42       | Budi Santoso | Laptop Gaming   | 1      | 15000000
-- 42       | Budi Santoso | Mouse Logitech  | 2      | 700000`}
      />

      <h2>5. Subquery (Query di Dalam Query)</h2>
      <p>
        Subquery adalah query yang bersarang di dalam query lain—hasilnya
        digunakan sebagai filter atau sumber data. Cocok untuk kondisi
        perbandingan yang melibatkan agregasi:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Produk dengan harga di atas rata-rata
SELECT nama, harga FROM produk
WHERE harga > (SELECT AVG(harga) FROM produk);

-- Kategori yang punya lebih dari 5 produk
SELECT nama FROM kategori
WHERE id IN (
  SELECT kategori_id FROM produk
  GROUP BY kategori_id
  HAVING COUNT(*) > 5
);

-- User yang belum pernah order (NOT IN)
SELECT nama, email FROM users
WHERE id NOT IN (SELECT DISTINCT user_id FROM orders);`}
      />

      <InfoBox type="tip" title="JOIN vs Subquery — Mana yang Lebih Cepat?">
        Secara umum, <strong>JOIN lebih cepat</strong> daripada Subquery untuk
        dataset besar karena database engine bisa mengoptimasi JOIN lebih baik.
        Gunakan Subquery hanya saat logikanya terlalu kompleks untuk JOIN, atau
        saat kamu perlu hasil dari satu query sebagai filter query lain.
      </InfoBox>
    </>
  );
}
