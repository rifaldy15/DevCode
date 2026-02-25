import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function RequirementPlanning() {
  return (
    <>
      <h1>Requirement &amp; Perencanaan Project Fullstack</h1>
      <p>
        Selamat datang di <strong>Fullstack Capstone Project</strong>! Di sini
        kamu akan menggabungkan semua ilmu yang telah dipelajari — React/Next.js
        di frontend, Laravel API di backend, dan Database SQL sebagai fondasi —
        menjadi <strong>satu aplikasi nyata</strong> yang utuh dan terintegrasi.
      </p>
      <p>
        Sebelum mengetik satu baris kode pun, developer profesional selalu
        memulai dengan <strong>perencanaan</strong>. Tanpa rencana, project akan
        menjadi labirin tanpa pintu keluar.
      </p>

      <h2>1. Studi Kasus: Aplikasi &quot;TokoKu&quot;</h2>
      <p>
        Kita akan membangun <strong>Mini E-Commerce</strong> bernama
        &quot;TokoKu&quot; dengan fitur inti:
      </p>
      <ul>
        <li>🔐 Registrasi &amp; Login (JWT Authentication)</li>
        <li>📦 CRUD Produk (admin bisa kelola, user bisa lihat)</li>
        <li>🛒 Keranjang Belanja (tambah, hapus, update jumlah)</li>
        <li>📋 Checkout &amp; Riwayat Pesanan</li>
        <li>👤 Profil User</li>
      </ul>

      <h2>2. Arsitektur Fullstack</h2>
      <p>
        Berikut gambaran besar bagaimana frontend, backend, dan database saling
        berkomunikasi. Pahami diagram ini karena ia akan menjadi peta
        perjalananmu selama membangun project:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`Arsitektur Aplikasi TokoKu:

┌─────────────────────────────────────────────────────┐
│                    FRONTEND                         │
│              (Next.js / React)                      │
│                                                     │
│  ┌─────────┐  ┌──────────┐  ┌──────────────────┐    │
│  │ Halaman │  │Komponen  │  │ State Management │    │
│  │ (Pages) │  │(UI Cards)│  │ (React Query)    │    │
│  └────┬────┘  └──────────┘  └────────┬─────────┘    │
│       │                              │              │
│       └──────────┬───────────────────┘              │
│                  │ HTTP Request (fetch/axios)       │
└──────────────────┼──────────────────────────────────┘
                   │  JSON API
                   ▼
┌──────────────────┼──────────────────────────────────┐
│                  │        BACKEND                   │
│              (Laravel 11 API)                       │
│                                                     │
│  ┌───────────┐  ┌───────────┐  ┌────────────────┐   │
│  │  Routes   │  │Controller │  │    Model       │   │
│  │ (api.php) │─>│  (Logic)  │─>│  (Eloquent)    │   │
│  └───────────┘  └───────────┘  └───────┬────────┘   │
│                                        │            │
│  ┌───────────┐  ┌───────────┐          │            │
│  │ Middleware│  │ Sanctum   │          │            │
│  │ (Auth)    │  │(JWT/Token)│          │            │
│  └───────────┘  └───────────┘          │            │
└────────────────────────────────────────┼────────────┘
                                         │
                                         ▼
                                 ┌───────────────┐
                                 │   Database    │
                                 │   (MySQL)     │
                                 │               │
                                 │ users         │
                                 │ produk        │
                                 │ kategori      │
                                 │ orders        │
                                 │ order_items   │
                                 └───────────────┘`}
      />

      <h2>3. Desain Database (ERD)</h2>
      <p>
        Sebelum coding backend, kita harus merancang skema database. Tabel-tabel
        ini menyimpan semua data aplikasi — dari user, produk, hingga pesanan:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="sql"
        initialCode={`-- Skema Database TokoKu

CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE kategori (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE produk (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  deskripsi TEXT,
  harga INT UNSIGNED NOT NULL,
  stok INT UNSIGNED NOT NULL DEFAULT 0,
  gambar VARCHAR(255),
  kategori_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (kategori_id) REFERENCES kategori(id) ON DELETE SET NULL
);

CREATE TABLE orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  total INT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('pending','diproses','dikirim','selesai','batal') DEFAULT 'pending',
  alamat TEXT NOT NULL,
  catatan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL,
  produk_id BIGINT NOT NULL,
  jumlah INT UNSIGNED NOT NULL DEFAULT 1,
  harga_saat_beli INT UNSIGNED NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (produk_id) REFERENCES produk(id)
);`}
      />

      <h2>4. API Endpoint Planning</h2>
      <p>
        Daftar semua API endpoint yang akan kita buat. Setiap endpoint mewakili
        satu aksi yang bisa dilakukan frontend terhadap backend:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`API Endpoints yang akan kita buat:

AUTH
  POST   /api/register          → Registrasi user baru
  POST   /api/login             → Login, dapatkan token
  POST   /api/logout            → Logout, hapus token
  GET    /api/user               → Profil user yang login

PRODUK (Public)
  GET    /api/produk             → Daftar produk (+ search, filter, pagination)
  GET    /api/produk/{slug}      → Detail 1 produk
  GET    /api/kategori           → Daftar kategori

PRODUK (Admin Only)
  POST   /api/admin/produk       → Tambah produk
  PUT    /api/admin/produk/{id}  → Update produk
  DELETE /api/admin/produk/{id}  → Hapus produk

ORDER (Authenticated)
  POST   /api/orders             → Buat pesanan baru (checkout)
  GET    /api/orders             → Riwayat pesanan user
  GET    /api/orders/{id}        → Detail pesanan`}
      />

      <h2>5. Struktur Folder Project</h2>
      <p>
        Arsitektur folder yang rapi adalah kunci maintainability. Berikut
        struktur yang akan kita gunakan — backend dan frontend dipisah dalam
        folder masing-masing:
      </p>
      <InteractiveCodeEditor
        hidePreview={true}
        language="md"
        initialCode={`tokoku/
├── backend/                ← Laravel 11 API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   │   ├── AuthController.php
│   │   │   ├── ProdukController.php
│   │   │   └── OrderController.php
│   │   └── Models/
│   ├── routes/api.php
│   └── database/migrations/
│
├── frontend/               ← Next.js App
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx              (Homepage)
│   │   │   ├── produk/[slug]/page.tsx (Detail)
│   │   │   ├── keranjang/page.tsx    (Cart)
│   │   │   ├── checkout/page.tsx
│   │   │   └── login/page.tsx
│   │   ├── components/
│   │   ├── lib/api.ts               (API helper)
│   │   └── hooks/
│   │       ├── useAuth.ts
│   │       └── useCart.ts
│   └── package.json
│
└── README.md`}
      />

      <InfoBox type="info" title="Mulai dari Backend atau Frontend?">
        Selalu mulai dari <strong>Backend (API) terlebih dahulu</strong>.
        Alasannya sederhana: frontend membutuhkan data dari API. Jika API belum
        ada, frontend hanya bisa menampilkan data dummy. Bangun API → test
        dengan Postman → baru hubungkan ke frontend.
      </InfoBox>
    </>
  );
}
