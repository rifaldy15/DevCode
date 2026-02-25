import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function Dml() {
  return (
    <>
      <h1>DML — Data Manipulation Language</h1>
      <p>
        Jika DDL adalah arsitek gedung, maka <strong>DML</strong> adalah
        penghuni yang mengisi, menata, mencari, dan membersihkan barang di dalam
        gedung. DML adalah perintah SQL yang paling sering kamu gunakan
        sehari-hari: <strong>INSERT, SELECT, UPDATE, DELETE</strong> — empat
        operasi suci yang dikenal sebagai <strong>CRUD</strong>.
      </p>

      <h2>1. INSERT — Memasukkan Data</h2>
      <p>
        Perintah <code>INSERT INTO</code> menambahkan baris baru ke tabel. Kamu
        bisa memasukkan satu baris atau banyak baris sekaligus untuk efisiensi:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Insert satu baris
INSERT INTO produk (nama, harga, stok, kategori_id)
VALUES ('Laptop Gaming ASUS', 15000000, 10, 1);

-- Insert banyak baris sekaligus (lebih efisien!)
INSERT INTO produk (nama, harga, stok, kategori_id) VALUES
  ('Mouse Logitech',     350000,   50, 2),
  ('Keyboard Mechanical', 750000,   25, 2),
  ('Monitor 27 inch',    4500000,  8,  3),
  ('Webcam HD',          450000,   30, 3);

-- Insert dengan mengabaikan kolom opsional (akan terisi DEFAULT/NULL)
INSERT INTO produk (nama, harga) VALUES ('Produk Baru', 100000);`}
      />

      <h2>2. SELECT — Mengambil Data (Query)</h2>
      <p>
        <code>SELECT</code> adalah perintah yang paling sering kamu gunakan. Ia
        memiliki banyak "senjata" seperti <code>WHERE</code>,{" "}
        <code>ORDER BY</code>, <code>LIMIT</code>, dan <code>DISTINCT</code>{" "}
        untuk menyaring dan mengurutkan data sesuai kebutuhan:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Ambil SEMUA kolom dan SEMUA baris
SELECT * FROM produk;

-- Ambil kolom tertentu saja (lebih efisien!)
SELECT nama, harga, stok FROM produk;

-- WHERE — Filter data berdasarkan kondisi
SELECT * FROM produk WHERE harga > 1000000;
SELECT * FROM produk WHERE stok = 0;
SELECT * FROM produk WHERE nama LIKE '%gaming%'; -- Pencarian parsial

-- Operator perbandingan
SELECT * FROM produk WHERE harga >= 500000 AND harga <= 2000000;
SELECT * FROM produk WHERE harga BETWEEN 500000 AND 2000000; -- Sama saja!
SELECT * FROM produk WHERE kategori_id IN (1, 2, 3);
SELECT * FROM produk WHERE gambar IS NULL;     -- Kolom kosong
SELECT * FROM produk WHERE gambar IS NOT NULL;  -- Kolom terisi

-- ORDER BY — Urutkan hasil
SELECT * FROM produk ORDER BY harga ASC;         -- Termurah dulu
SELECT * FROM produk ORDER BY harga DESC;        -- Termahal dulu
SELECT * FROM produk ORDER BY nama ASC, harga DESC; -- Multi sort

-- LIMIT & OFFSET — Pagination
SELECT * FROM produk ORDER BY id DESC LIMIT 10;           -- 10 terbaru
SELECT * FROM produk ORDER BY id DESC LIMIT 10 OFFSET 20; -- Halaman 3

-- DISTINCT — Hilangkan duplikat
SELECT DISTINCT kategori_id FROM produk;`}
      />

      <h2>3. UPDATE — Mengubah Data</h2>
      <p>
        Perintah <code>UPDATE</code> mengubah nilai data yang sudah ada. Selalu
        pastikan menyertakan <code>WHERE</code> agar tidak mengubah seluruh
        baris dalam tabel:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Update satu kolom
UPDATE produk SET harga = 14000000 WHERE id = 1;

-- Update banyak kolom sekaligus
UPDATE produk
SET harga = 13500000, stok = 8, aktif = FALSE
WHERE id = 1;

-- Update berdasarkan kondisi (banyak baris sekaligus!)
UPDATE produk SET stok = 0 WHERE stok < 3;

-- ⚠️ BAHAYA: UPDATE tanpa WHERE = mengubah SEMUA BARIS!
-- UPDATE produk SET harga = 0;  ← JANGAN LAKUKAN INI!`}
      />

      <InfoBox
        type="warning"
        title="Selalu Pakai WHERE saat UPDATE dan DELETE!">
        Lupa menulis <code>WHERE</code> di perintah UPDATE atau DELETE adalah
        salah satu kesalahan paling fatal di dunia database. Semua baris akan
        terkena dampaknya. Biasakan selalu menulis <code>WHERE</code> terlebih
        dahulu, baru isi SET/DELETE-nya!
      </InfoBox>

      <h2>4. DELETE — Menghapus Data</h2>
      <p>
        <code>DELETE</code> menghapus baris dari tabel. Di dunia nyata,
        developer profesional lebih sering menggunakan teknik{" "}
        <strong>Soft Delete</strong> (menandai data sebagai tidak aktif)
        daripada menghapus permanen:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Hapus satu baris berdasarkan ID
DELETE FROM produk WHERE id = 5;

-- Hapus berdasarkan kondisi
DELETE FROM produk WHERE stok = 0 AND aktif = FALSE;

-- ⚠️ BAHAYA: DELETE tanpa WHERE = hapus SEMUA DATA!
-- DELETE FROM produk;  ← INI MENGHAPUS SELURUH ISI TABEL!

-- 💡 TIP: Soft Delete — Jangan benar-benar hapus, tandai saja!
-- Ini adalah best practice di aplikasi production.
UPDATE produk SET aktif = FALSE, deleted_at = NOW() WHERE id = 5;

-- Lalu tampilkan hanya yang aktif:
SELECT * FROM produk WHERE aktif = TRUE;`}
      />

      <h2>5. Aggregate Functions (Fungsi Ringkasan)</h2>
      <p>
        Fungsi agregasi merangkum banyak baris menjadi satu nilai — menghitung
        jumlah, rata-rata, total, nilai minimum dan maksimum. Dikombinasikan
        dengan <code>GROUP BY</code>, kamu bisa membuat laporan instan dari
        jutaan baris data:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- COUNT — Hitung jumlah baris
SELECT COUNT(*) AS total_produk FROM produk;
SELECT COUNT(*) AS habis_stok FROM produk WHERE stok = 0;

-- SUM — Jumlahkan nilai
SELECT SUM(stok) AS total_stok FROM produk;
SELECT SUM(harga * stok) AS nilai_inventaris FROM produk;

-- AVG — Rata-rata
SELECT AVG(harga) AS rata_rata_harga FROM produk;

-- MIN & MAX
SELECT MIN(harga) AS termurah, MAX(harga) AS termahal FROM produk;

-- GROUP BY — Kelompokkan berdasarkan kategori
SELECT
  kategori_id,
  COUNT(*) AS jumlah_produk,
  AVG(harga) AS rata_harga,
  SUM(stok) AS total_stok
FROM produk
GROUP BY kategori_id;

-- HAVING — Filter setelah GROUP BY
SELECT kategori_id, COUNT(*) AS jumlah
FROM produk
GROUP BY kategori_id
HAVING jumlah > 5; -- Hanya kategori dengan >5 produk`}
      />

      <InfoBox type="tip" title="Urutan Eksekusi SQL Query">
        SQL tidak dieksekusi dari atas ke bawah! Urutannya:
        <br />
        <code>
          FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
        </code>
        <br />
        <br />
        Ini penting untuk memahami mengapa kamu tidak bisa pakai alias (AS) di
        WHERE, tapi bisa di ORDER BY!
      </InfoBox>
    </>
  );
}
