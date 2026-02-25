import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function DataFetching() {
  return (
    <>
      <h1>Data Fetching Server React Ajaib</h1>
      <p>
        Lupakan masa kelam penarikan data <code>useEffect</code> di React yang
        berbelit-belit dan merusak mata karena tampilan layar tulisan{" "}
        <i>"Loading..."</i> yang berkepanjangan setiap kita pindah rute. Next.js
        App Router (karena secara default merender dari Server) merombak total
        cara kita menelan data API dari Backend Database sejenis
        Laravel/Supabase.
      </p>

      <h2>1. The Native Server Fetching (Murni)</h2>
      <p>
        Pernahkah kamu bermimpi seandainya kita bisa langsung menyedot data
        Internet Asinkron ke dalam sebuah Komponen Tampilan (Functional
        Component) <strong>tanpa perantara State dan Hooks</strong>? Karena
        komponen kita sekarang berjalan di Server Node.js, kita bisa menjadikan
        komponen itu sendiri Asynchronous!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// File: src/app/berita/page.tsx

// 1. Tancapkan kata ASYNC di depan Komponen Bawaan (React murni tidak bisa begini!)
export default async function HalamanBerita() {

  // 2. Tembak Fetch Panggilan API langsung di level Atas Akar. Pakai Await!
  const response = await fetch("https://api.myweb.com/beritahariini");
  const dataBerkas = await response.json();

  // 3. Render map Array-nya Langsung. 
  // (Layar browser user TIDAK AKAN MUNCUL DULU sblm fetch beres! Server menahannya!)
  return (
    <ul>
      {dataBerkas.map((item) => (
        <li key={item.id}>{item.judulTertinggi}</li>
      ))}
    </ul>
  );
}`}
      />

      <h2>2. Static vs Dynamic (Kesaktian Next.js Caching)</h2>
      <p>
        Lebih gila lagi, Next.js mendesajn ulang mesin Fetch API Bawaan Web
        sehingga punya Memori Simpanan Cache. Apa maksutnya?
      </p>

      <h3>SSG: Static-Site Generation (Cache Abadi)</h3>
      <p>
        Bila data API mu adalah list profil perusahaan yang TAK PERNAH GANTI
        berbulan-bulan. Cukup <code>fetch()</code> biasa. Next.js saat di-Deploy
        akan menyedot datanya <strong>SATU KALI SAJA</strong> lalu menjadikannya
        file HTML statis beku seumur hidup. Saat 1.000 user masuk sedetik,
        website ngebut ringan seperti The Flash sebab ga ada Fetch berulang ke
        server sungguhan.
      </p>

      <h3>SSR: Server-Side Rendering (Cache Dimatikan)</h3>
      <p>
        Tapi bila data API web mu adalah Indikator Saham Bitcoin Kripto harian
        atau Timeline Sosmed X yang tiap detik berubah angkanya, bekukan
        cahcenya akan jadi masalah basi. Kamu harus paksa Nextjs nge-Fetch Baru
        (Dinamis) Tiap Ada pengunjung datang.
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// Memaksa Matikan Memori Cache di Next JS
const res = await fetch("https://api.kripto.com/koinbaru", { cache: "no-store" });`}
      />

      <h3>ISR: Incremental Static Regeneration (Trik Tengah Cerdas)</h3>
      <p>
        Bila data API mu adalah portal berita Nasional? Diupdate gak tiap detik,
        kira-kira 1 jam sekali redaksi post artikel baru. Maka kamu bisa ngeset
        Fetch Cache tersebut Basi dalan timer waktu jam tertentu supaya server
        me-Refresh jaringannya otomatis memuat berita baru!
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="jsx"
        initialCode={`// Perbarui Memori HTML Beku otomatis setiap 3600 detik (1 Jam!)
const res = await fetch("https://api.news.com/berita", { next: { revalidate: 3600 } });`}
      />

      <InfoBox type="warning" title="Bagaimana Kalau Datanya Rahasia Klien?">
        Perlu diingat teknik keren ini adalah "Server-Components". Komponen
        dilarang keras bereaksi dengan kursor User (Dilarang pakai tombol
        ONCLICK ubah UI atau Input Text interaktif). Jika kamu mau bikin halaman
        Kasir Input keranjang, pisahkan bagian Form Tombolnya ke komponen file
        kecil terpisah yang dilabeli `"use client"`, baru sisipkan ke halaman
        raksasa milik SSR.
      </InfoBox>
    </>
  );
}
