import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";

export default function KomponenKustom() {
  return (
    <>
      <h1>Bab 5: Reusabilitas (Menyatukan Kode Berantakan)</h1>
      <p>
        "Jika kodenya bagus untuk ditaruh pada satu tombol, bagaimana kalau saya
        punya 50 Tombol di halaman yang sama?" Ini adalah perdebatan panjang di
        dunia industri nyata. Meng-Tulis ulang kode{" "}
        <code>
          bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded
        </code>{" "}
        sebanyak 50 kali sangat melanggar hukum Keringat Programmer (DRY: Don't
        Repeat Yourself).
      </p>

      <h2>
        Solusi 1 (Dianjurkan): Komponen Framework JavaScript (React / Vue)
      </h2>
      <p>
        Dalam 99% penyelesaian masalah <i>Modern Engineering</i>, kita
        membiarkan kode Tailwind memanjang mengerikan (Utility Hell), tapi
        membungkus induk pemanggilannya ke dalam{" "}
        <strong>Function / Component React!</strong>.
      </p>

      <pre className="bg-slate-900 text-sky-400 p-4 rounded overflow-x-auto text-sm my-4 font-mono shadow-inner border border-slate-700">
        <code>
          {`// File: ButtonSakti.jsx (Dipakai di Kerangka React JS Murni)

export function ButtonSakti({ children, onClick }) {
  // Hanya disinilah Teks Panjang itu Berkumpul 1 kali.
  return (
    <button 
      className="bg-sky-500 hover:bg-sky-600 active:scale-95 transition-all text-white font-bold py-2 px-6 rounded-full shadow-md"
      onClick={onClick}
    >
      {children}
    </button>
  );
}`}
        </code>
      </pre>
      <p>
        Setelah itu, cukup panggil nama{" "}
        <code>&lt;ButtonSakti&gt; Klik Saya &lt;/ButtonSakti&gt;</code> di
        seratus halaman berbeda tanpa harus mencopy-paste satupun kelas utilitas
        panjang Tailwind. Bersih & Minimalis!
      </p>

      <h2>
        Solusi 2 (Untuk Proyek HTML Kuno / Tradisional): Aturan Sakti{" "}
        <code>@apply</code>
      </h2>
      <p>
        Bagaimana jika bos perusahaan mewajibkan merakit pakai HTML polos, tanpa
        React JS sama sekali? Di sinilah mesin Tailwind CSS memperbolehkan kita{" "}
        <b>"Menciptakan kembali"</b> gaya Kelas CSS Konvensional Tradisional
        dengan alat sedot <code>@apply</code>.
      </p>

      <pre className="bg-slate-900 text-emerald-400 p-4 rounded overflow-x-auto text-sm my-4 font-mono shadow-inner border border-slate-700">
        <code>
          {`/* File: style.css Utama Sistem-Mu */

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  /* Kita sengaja menciptakan Kosa Kata / Karangan Custom Bernama Card Hijau! */
  .kartu-hebat-hijau {
    /* lalu kita menyedot 100 fitur kelas mini Tailwind masuk disuntik keras ke dalam Karangan kita! */
    @apply bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 shadow-xl hover:-translate-y-2 transition-transform;
  }
}
`}
        </code>
      </pre>

      <p>
        Lalu, dengan sombongnya di Ribuan Halaman HTML kamu cukup menulis hal
        sesingkat ini bagaikan CSS kuno (tapi performanya mesin canggih).
      </p>

      <pre className="bg-slate-900 text-sky-200 p-4 rounded overflow-x-auto text-sm my-4 font-mono shadow-inner border border-slate-700">
        <code>
          {`<!-- Lihat betapa rampingnya tag ini sekarang! -->
<div class="kartu-hebat-hijau">
  <h2>Ayo Belajar Cepat</h2>
  <p>Isi Paragraf.</p>
</div>`}
        </code>
      </pre>

      <InfoBox
        type="warning"
        title="Peringatan Keras Dari Pencipta Tailwind (Adam Wathan)">
        Meskipun <code>@apply</code> terlihat sangat menggoda mengobati jiwa
        Perfeksionis Klasik, penggunaannya{" "}
        <b>Sangat Tidak Disarankan Membabi-Buta</b> kecuali sekadar merapikan
        Elemen Inti Global seperti{" "}
        <i>Tombol Dasar, dan Kotak Pesan Error merah</i>. Sering menyalahgunakan
        @apply sama bohongnya kamu kembali menggunakan CSS Murni zaman
        dinosaurus. Kecepatan <i>developer flow</i> akan mandek lagi bertengkar
        mencari apa nama komponen itu!
      </InfoBox>
    </>
  );
}
