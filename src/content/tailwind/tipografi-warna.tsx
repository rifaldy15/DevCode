import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function TipografiWarna() {
  const typographyCode = `<!-- Memuat Engine Skrip Tailwind -->
<script src="https://cdn.tailwindcss.com"></script>

<div class="p-10 max-w-2xl mx-auto bg-stone-50 border-4 border-stone-200 rounded-3xl mt-8 font-serif relative overflow-hidden shadow-2xl">
  
  <!-- BACKGROUND DEKORASI -->
  <div class="absolute -top-10 -right-10 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
  <div class="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70"></div>
  
  <div class="relative z-10">
    <!-- TEKS GRADIENT -->
    <!-- bg-clip-text dan text-transparent akan menyedot warna gradient untuk ditempelkan spesifik hanya pada daging huruf saja ! -->
    <h1 class="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-fuchsia-600 to-rose-500 bg-clip-text text-transparent">
      Simfoni Warna
    </h1>
    
    <!-- SUBTITLE (Huruf Tipis / Kecil) -->
    <!-- tracking-widest = Spasi Antar Huruf (Letter Spacing) -->
    <p class="text-stone-500 uppercase tracking-widest text-sm font-bold mb-8">Edisi Musim Gugur 2026</p>
    
    <!-- PARAGRAPH (Ukuran Paragraf) -->
    <!-- text-lg = 18px, leading-relaxed = Baris Line-Height renggang, text-justify = Rata Kiri Kanan -->
    <p class="text-lg text-stone-700 leading-relaxed text-justify mb-6">
      Tidak perlu lagi membuka palet <i>Photoshop</i>. Tailwind menyusun warna bergradasi sistematis dari angka <strong>50 (Paling Putih Pucat)</strong> terus berjalan kelipatan seratus hingga titik kegelapan <strong>950 (Paling Hitam Pekat)</strong>. Inilah harmoni spektrum yang menjamin teks berukuran <span class="bg-yellow-200 text-yellow-900 px-1 font-mono rounded">text-sm</span> (Small) hingga <span class="bg-blue-200 text-blue-900 px-1 font-mono rounded">text-4xl</span> (Tituler Raksasa) tidak pernah meleset dari estetikanya.
    </p>

    <!-- TEKS GAYA DEKORATIF (Underline Dotted, dll) -->
    <p class="text-stone-600 font-medium my-4 italic border-l-4 border-rose-400 pl-4 py-2 bg-rose-50 rounded-r-lg">
      "Kecerdasan bukanlah memecahkan kode rumit, namun <span class="underline decoration-wavy decoration-rose-500 underline-offset-4 font-bold text-rose-700">menyederhanakannya</span> untuk dibaca esok hari."
    </p>

    <!-- TOMBOL MODERN (Gradients & Ring Focus) -->
    <button class="mt-4 w-full md:w-auto px-8 py-4 bg-gradient-to-br from-fuchsia-600 hover:from-fuchsia-500 to-rose-600 hover:to-rose-500 text-white font-bold rounded-xl shadow-lg shadow-rose-200 transform transition-all hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-rose-300">
      Jelajahi Spektrum
    </button>
  </div>
</div>`;

  return (
    <>
      <h1>Bab 3: Seni Tipografi & Spektrum Warna</h1>
      <p>
        Berapa banyak warna abu-abu kemerahan di dunia ini? Di CSS Klasik kamu
        harus menebak kode aneh seperti <code>#a49f99</code>. Di Tailwind,
        desainer jenius sudah menentukan standar palet{" "}
        <i>warna baku industri Amerika</i>.
      </p>

      <h2>Derajat Gelap Terang Palette Warna</h2>
      <p>
        Pilihlah salah satu warna utama buah-buahan (contoh: Slate, Red, Orange,
        Amber, Emerald, Cyan, Violet, Rose, Fuchsia, dll). Selanjutnya lekatkan
        angka <code>50</code> - <code>950</code> dibelakangnya.
      </p>
      <ul>
        <li>
          <code>text-blue-500</code> = Biru Laut Standar normal
        </li>
        <li>
          <code>bg-blue-900</code> = Latar Bekang Biru Dongker Gelap (Navy
          pelaut)
        </li>
        <li>
          <code>border-blue-100</code> = Bingkai Biru selembut warna Air Minum
        </li>
      </ul>

      <h2>Bermain dengan Ukuran Font</h2>
      <p>
        Sama seperti ukuran baju S, M, L, XL; Tailwind mengelompokkan ukuran{" "}
        <b>Font-Size</b> standar:
      </p>
      <ul>
        <li>
          <code>text-xs</code>: Sangat kecil (Mungil) untuk tulisan kaki catatan
          bawah (12px).
        </li>
        <li>
          <code>text-sm</code>: Kecil wajar untuk notifikasi/tanggal/waktu.
        </li>
        <li>
          <code>text-base</code>: (Default Teks) Rata-rata paragraf nyaman
          dibaca normal (16px).
        </li>
        <li>
          <code>text-lg</code> dan <code>text-xl</code>: Cocok membungkus
          Paragraf Artikel Blog supaya tidak mepet kecil.
        </li>
        <li>
          <code>text-2xl</code> s/d <code>text-9xl</code>: Derajat Kebesaran
          sebuah Judul (Header Utama Layar)!
        </li>
      </ul>

      <InteractiveCodeEditor initialCode={typographyCode} />

      <h2>Atribut Teks Dekorasi Super Kaya</h2>
      <p>
        Perhatikan betapa mudahnya merias kutipan teks (Quote) pada boks kode
        contoh di atas. Bayangkan jika memakai CSS, Anda harus menulis:{" "}
        <code>
          font-style: italic; border-left: 4px solid red; background: #fff1f2;
          padding-left: 1rem;
        </code>
        . Cukup singkat di dalam HTML Tailwind dengan:{" "}
        <code>italic border-l-4 border-rose-400 bg-rose-50 pl-4</code>. Sangat
        puitis dan terbaca jelas!
      </p>

      <InfoBox type="tip" title="Trik Gradient Text Ala Silicon Valley">
        Ingin tulisan terlihat sangat mahal bergemerlap warna permen di latar
        gelap? Aktifkan saklar <code>bg-clip-text text-transparent</code> dengan
        kombo kombinasi gradien biasa{" "}
        <code>bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500</code>
        . Teks seketika akan menembus warna background di belakang urat
        dagingnya!
      </InfoBox>
    </>
  );
}
