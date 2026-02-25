import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function DataFetchingRSC() {
  return (
    <>
      <h1>Data Fetching &amp; React Server Components</h1>
      <p>
        Di bab sebelumnya kamu sudah mengenal routing dan layout Next.js. Kini
        saatnya menyelami kehebatan terbesar App Router:{" "}
        <strong>React Server Components (RSC)</strong>. Ini adalah revolusi
        terbesar di dunia React sejak lahirnya Hooks — komponen yang berjalan
        100% di server, tidak pernah mengirim JavaScript-nya ke browser user,
        dan bisa langsung <code>await</code> data tanpa <code>useState</code>{" "}
        atau <code>useEffect</code>!
      </p>

      <h2>1. Server Components vs Client Components</h2>
      <p>
        Di Next.js App Router,{" "}
        <strong>semua komponen adalah Server Component secara default</strong>.
        Ia dieksekusi di mesin server Node.js saat ada request masuk, lalu
        mengirim HTML jadi ke browser — bukan kode JS.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// ✅ SERVER COMPONENT (Default di Next.js App Router)
// File: app/produk/page.tsx
// Tidak perlu "use client" — otomatis jalan di server!

export default async function HalamanProduk() {
  // Langsung panggil API / Database di sini!
  const res = await fetch("https://api.toko.com/produk");
  const produk = await res.json();

  return (
    <div>
      <h1>Daftar Produk</h1>
      <ul>
        {produk.map(p => (
          <li key={p.id}>{p.nama} — Rp{p.harga.toLocaleString()}</li>
        ))}
      </ul>
    </div>
  );
}

// ⚡ Keuntungan: JavaScript komponen ini TIDAK dikirim ke browser!
// ⚡ Data sudah ter-render jadi HTML murni. SEO Sempurna!`}
      />

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// 🔶 CLIENT COMPONENT — Hanya jika BUTUH interaktivitas browser
// File: components/TombolKeranjang.tsx
"use client"; // ← Tanda wajib!

import { useState } from "react";

export function TombolKeranjang() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <button onClick={() => setJumlah(jumlah + 1)}>
      🛒 Keranjang ({jumlah})
    </button>
  );
}

// ⚠️ Hanya gunakan "use client" jika butuh: onClick, onChange,
// useState, useEffect, useRef, atau Web API browser lainnya.`}
      />

      <InfoBox type="info" title="Kapan Pakai Server vs Client?">
        <strong>Server Component:</strong> Fetch data, akses database, baca
        file, render konten statis, sembunyikan API key.
        <br />
        <strong>Client Component:</strong> Tombol interaktif, form input,
        animasi, state lokal, event handler (onClick, onChange).
        <br />
        <br />
        Aturan emas:{" "}
        <em>
          Jadikan Server Component sebanyak mungkin, Client Component sesedikit
          mungkin.
        </em>
      </InfoBox>

      <h2>2. Strategi Caching Next.js</h2>
      <p>
        Next.js memodifikasi fungsi <code>fetch()</code> bawaan dengan sistem
        caching pintar. Kamu bisa mengontrol kapan data di-cache dan kapan harus
        di-refresh:
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// 1️⃣ STATIC (SSG) — Cache selamanya, super cepat!
// Cocok untuk: halaman About, daftar kategori yang jarang berubah
const res = await fetch("https://api.com/profil");

// 2️⃣ ISR (Incremental Static Regeneration) — Cache + auto-refresh
// Cocok untuk: blog, berita, produk yang update per jam
const res = await fetch("https://api.com/berita", {
  next: { revalidate: 3600 } // Refresh setiap 1 jam
});

// 3️⃣ DYNAMIC (SSR) — Selalu fresh, no cache
// Cocok untuk: dashboard realtime, data user login
const res = await fetch("https://api.com/saldo", {
  cache: "no-store"
});`}
      />

      <h2>3. Streaming &amp; Suspense (Loading Cerdas)</h2>
      <p>
        Masalah SSR tradisional: user harus menunggu SEMUA data selesai di-fetch
        sebelum melihat apapun di layar. Dengan <strong>Streaming</strong>,
        Next.js mengirim bagian halaman yang sudah siap terlebih dahulu,
        sementara bagian yang masih loading ditampilkan sebagai
        skeleton/spinner.
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// File: app/dashboard/page.tsx
import { Suspense } from "react";
import { GrafikPenjualan } from "./GrafikPenjualan";
import { TabelPesanan } from "./TabelPesanan";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1> {/* ← Ini langsung muncul! */}

      {/* Bagian ini muncul duluan jika sudah siap */}
      <Suspense fallback={<p>⏳ Memuat grafik...</p>}>
        <GrafikPenjualan />
      </Suspense>

      {/* Bagian ini loading terpisah, tidak menghalangi yang lain */}
      <Suspense fallback={<p>⏳ Memuat pesanan...</p>}>
        <TabelPesanan />
      </Suspense>
    </div>
  );
}

// ✨ Hasil: User melihat header langsung, grafik muncul duluan,
// lalu tabel menyusul — bukan layar putih menunggu semuanya!`}
      />

      <h3>File loading.tsx (Shortcut Ajaib)</h3>
      <p>
        Next.js punya trik spesial: cukup buat file <code>loading.tsx</code> di
        folder route manapun, dan ia otomatis menjadi Suspense fallback untuk
        seluruh halaman tersebut!
      </p>

      <InteractiveCodeEditor
        hidePreview={true}
        language="jsx"
        initialCode={`// File: app/produk/loading.tsx
// Otomatis tampil saat halaman /produk sedang loading!

export default function Loading() {
  return (
    <div className="animate-pulse space-y-4 p-8">
      <div className="h-8 bg-gray-200 rounded w-1/3"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>
  );
}`}
      />

      <InfoBox type="warning" title="Jangan Campur Aduk!">
        Server Component <strong>tidak boleh</strong> mengimpor Client Component
        yang mengandung <code>useState</code> secara langsung sebagai children
        biasa — itu akan menjadikan seluruh pohon menjadi client. Sebaliknya,
        <strong> sisipkan Client Component kecil</strong> ke dalam Server
        Component besar sebagai komponen anak yang terisolasi.
      </InfoBox>
    </>
  );
}
