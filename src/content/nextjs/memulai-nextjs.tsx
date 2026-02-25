import React from "react";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";
import { InfoBox } from "@/components/materi/InfoBox";

export default function MemulaiNextjs() {
  return (
    <>
      <h1>Memulai Next.js (The React Framework)</h1>
      <p>
        Kamu sudah jago React? Bagus. Tapi tahu kah kamu bahwa pembuat React
        (tim Meta/Facebook) sendiri merekomendasikan seluruh developer untuk
        TIDAK LAGI merakit aplikasi React polosan dari nol (pakai Create React
        App)? Mereka menyarankan untuk langsung menggunakan Framefowrk di atas
        React, dan yang paling populer sejagad raya saat ini adalah{" "}
        <strong>Next.js</strong> buatan Vercel.
      </p>

      <h2>Kenapa Next.js? (Masalah pada React Murni)</h2>
      <p>
        Aplikasi React Murni (SPA / Single Page Application) itu sepenuhnya
        dirender di sisi client (Client-Side Rendering). Saat pengunjung membuka
        website react, mereka mendownload file JavaScript kosong raksasa, lalu
        menunggu sepersekian detik sampai layarnya terbentuk. Dampaknya?
      </p>

      <ul>
        <li>
          <strong>Loyo di HP Kentang:</strong> Boros CPU dan Baterai pengunjung.
        </li>
        <li>
          <strong>SEO Sangat Buruk:</strong> Bot Google kebingungan merayapi
          konten yang aslinya belum digambar hingga JS nya tereksekusi penuh.
        </li>
        <li>
          <strong>Setup Ribet:</strong> Kamu harus menginstal{" "}
          <code>react-router-dom</code> sendiri, mengatur bundler Vite/Webpack
          sendiri.
        </li>
      </ul>

      <h2>Solusi Next.js: Server-Side Rendering (SSR) & Server Components</h2>
      <p>
        Next.js memiliki kekuatan <strong>Beringas</strong> untuk merender
        kodingan JSX React di komputer Server (bukan di HP Client). Sehingga
        yang dikirimkan ke layar pengunjung adalah bentuk file HTML utuh matang.
        Sangat cepat, dan sangat dicintai oleh Bot Google (SEO Sempurna)!
      </p>

      <h2>Cara Instalasi</h2>
      <p>
        Lupakan <code>npx create-react-app</code>, inilah standar wajib masa
        depan dunia Web Development:
      </p>

      <InteractiveCodeEditor hidePreview={true}
        language="bash"
        initialCode={`npx create-next-app@latest my-project\ncd my-project\nnpm run dev`}
      />

      <p>
        Saat instalasi, kamu akan disodorkan beberapa pertanyaan. Panduan
        praktis hari ini:
      </p>
      <ul>
        <li>
          Gunakan <strong>TypeScript?</strong> Yes (Wajib di tahun 2024+)
        </li>
        <li>
          Gunakan <strong>Tailwind CSS?</strong> Yes
        </li>
        <li>
          Gunakan <strong>App Router?</strong> Yes (Ini arsitektur rilis terbaru
          & terevolusioner)
        </li>
      </ul>

      <h2>Struktur Folder App Router</h2>
      <p>
        Setelah terinstall, seluruh nadimu akan berdetak di dalam folder{" "}
        <code>/src/app</code>.
      </p>
      <InteractiveCodeEditor hidePreview={true}
        language="md"
        initialCode={`my-project/
├── src/
│   ├── app/
│   │   ├── globals.css  <-- File CSS Utama Tailwindmu
│   │   ├── layout.tsx   <-- Pembungkus Root Body HTML tertinggi
│   │   └── page.tsx     <-- Halaman Beranda (Homepage) UTAMA
├── public/              <-- Taruh gambar .jpg/.png logo disini
└── package.json`}
      />

      <InfoBox type="tip" title="Sadarilah Konsep Server vs Client!">
        Di Next.js 13+ (App Router), semua komponen secara default adalah{" "}
        <strong>Server Components</strong>. Artinya kodemu diam-diam berjalan di
        mesin Backend Vercel. Kamu TIDAK BISA memakai <code>useState</code> atau{" "}
        <code>onClick</code> di dalamnya kecuali kamu menambahkan baris mantra{" "}
        <code>"use client";</code> di puncak file paling atas!
      </InfoBox>
    </>
  );
}
