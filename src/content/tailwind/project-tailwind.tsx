import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ProjectTailwind() {
  const tailwindProjectCode = `<!-- [Mini Capstone Tailwind] Klona Desain Mini Spotify Player -->
<!-- Wajib Sertakan Engine (Dibiarkan) -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- LAYAR HANDPHONE PENUH (Hitam Pekat) -->
<div class="h-screen w-full bg-zinc-900 text-white flex items-center justify-center font-sans tracking-wide">
  
  <!-- KARDUS PEMUTAR MUSIK (Card) -->
  <!-- TODO 1: Beri efek kaca buram latar (backdrop-blur-md & bg-white/10) pada kotak luar hitam ini! -->
  <div class="w-80 rounded-3xl p-6 shadow-2xl border border-zinc-translate-y-2 relative overflow-hidden transition-all duration-300">
    
    <!-- Top Bar (Back & Menu) -->
    <!-- TODO 2: Jadikan 2 icon ini sejajar kiri & kanan layar saling mepet batas (Gunakan flex)! -->
    <div class="mb-6">
      <button class="text-zinc-400 hover:text-white transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <span class="text-xs font-bold uppercase tracking-widest text-zinc-400 mt-1 block text-center flex-1">Sedang Diputar</span>
      <button class="text-zinc-400 hover:text-white transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
      </button>
    </div>

    <!-- Album Art Cover -->
    <div class="w-full aspect-square bg-zinc-800 rounded-2xl mb-8 shadow-2xl overflow-hidden group border border-zinc-700">
      <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500&auto=format&fit=crop" alt="Album Cover" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
    </div>

    <!-- Song Info -->
    <!-- TODO 3: Posisikan Teks Judul dan Nama Artis ke sisi Kiri, Heart Icon ke Kanan! -->
    <div class="mb-6">
      <div>
        <h2 class="text-2xl font-bold text-white mb-1 truncate">Malam Indah</h2>
        <p class="text-zinc-400 text-sm font-medium">Musisi Jalanan Jakarta</p>
      </div>
      <button class="text-emerald-500 hover:scale-110 active:scale-95 transition-transform mt-2 md:mt-0">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
      </button>
    </div>

    <!-- Progress Bar -->
    <div class="mb-8">
      <!-- TODO 4: Ganti warna dasar progress bar panjang (bg-zinc-700) dan titik hijaunya (bg-emerald-500)! -->
      <div class="w-full h-1.5 bg-zinc-600 rounded-full cursor-pointer relative group">
        <div class="h-full bg-white rounded-full w-1/3 group-hover:bg-emerald-500 transition-colors"></div>
        <div class="absolute left-1/3 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-sm transition-opacity"></div>
      </div>
      <div class="flex justify-between text-[11px] text-zinc-400 mt-2 font-medium">
        <span>1:24</span>
        <span>4:02</span>
      </div>
    </div>

    <!-- Playback Controls -->
    <!-- TODO 5: Rapikan jarak icon tombol Play dkk jadi Center Sejajar persis (Sekarang kan masih nyender kiri)! -->
    <div class="flex gap-4 mb-2">
      <!-- Shuffle -->
      <button class="text-emerald-500 hover:text-emerald-400 transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 14 4 4-4 4"/><path d="M22 18H12a4 4 0 0 1-4-4 4 4 0 0 0-4-4H2"/><path d="m6 14-4-4 4-4"/><path d="M2 10h2a4 4 0 0 1 4 4 4 4 0 0 0 4 4h10"/></svg>
      </button>
      <!-- Prev -->
      <button class="text-zinc-100 hover:text-white transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/></svg>
      </button>
      <!-- BIG PLAY BUTTON -->
      <button class="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-white/10">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
      </button>
      <!-- Next -->
      <button class="text-zinc-100 hover:text-white transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/></svg>
      </button>
      <!-- Repeat -->
      <button class="text-zinc-400 hover:text-white transition">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
      </button>
    </div>

  </div>
</div>`;

  return (
    <>
      <h1>Bab 6: Capstone Project (Kloning UI Populer)</h1>
      <p>
        Kamu telah memegang kunci pamungkas dunia desain warna cepat, jarak
        akurat, grid pembelah layar, hingga reaktivitas (Responsif). Sekarang
        saatnya otak kanannya diperas 100% untuk menduplikasi karya yang sudah
        pernah ditelurkan oleh Desainer Kelas Dunia.
      </p>

      <h2>🔥 Misi Terakhir Tailwind: Membedah Spotify Player</h2>
      <p>
        Pernah terpukau melihat cantiknya UI aplikasi pemutar musim di Handphone
        Pintar modern bersinar-sinar dalam balutan *"Dark Mode"* elegan? Jangan
        khawatir, karena struktur dasarnya sudah saya siapkan secara kasar di
        kotak koding bawah ini.
      </p>

      <InfoBox type="tip" title="📝 Daftar Ceklis Modifikasi Kode">
        Cari baris dalam kolom kode yang dipasangi komentar{" "}
        <code>&lt;!-- TODO: --&gt;</code> dan selesaikan tantangannya:
        <br />
        <br />
        1. Kotak besar hitam (pembungkus album art) terasa mati. Beri sihir
        transparansi <code>backdrop-blur-md bg-white/10</code>. <br />
        2. Bilah navigasi tas (*Top Bar*) berantakan! Tambahkan{" "}
        <code>flex justify-between items-center</code> agar icon "&lt;" saling
        dorong ke pojokan.
        <br />
        3. Judul Lagu & Nama penyanyi masih menimpa bentuk icon hati (*Love*) ke
        bawah! Jadikan <code>flex justify-between items-end</code> di wadahnya.
        <br />
        4. Mengganti tema bar durasi musik. Cari baris yang disuruh menyulap
        warna abu-abu ke <code>bg-zinc-700</code> dengan tuas sorotan menjadi{" "}
        <code>group-hover:bg-emerald-500</code> (Hijau khas Spotify).
        <br />
        5. Tombol Play/Pause dkk malahan rebahan nongkrong mepet ke kiri.
        Paksalah mereka ke tengah kerumunan dengan{" "}
        <code>items-center justify-between</code>!
      </InfoBox>

      <InteractiveCodeEditor initialCode={tailwindProjectCode} />

      <p>
        Bila antarmukamu sekarang sudah menyerupai *App Clone Spotify* mini
        dengan persentase 90% mirip, **KAMU SUDAH LULUS UNIVESITAS TAILWIND!**.
        Kamu sudah resmi pantas mencantumkan badge "Tailwind CSS UI" ke dalam
        dokumen Lembar Riwayat Hidup (CV) Pencari Kerjamu.
      </p>

      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <h2 style={{ color: "#eab308" }}>
          ✨ NEXT TRACK: JAVASCRIPT LOGIC & DOM ✨
        </h2>
        <p>
          <i>(Dunia sudah Cantik, sekarang... Nyalakan Nyawanya!)</i>
        </p>
      </div>
    </>
  );
}
