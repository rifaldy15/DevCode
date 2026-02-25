import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ResponsifTailwind() {
  const responsiveCode = `<!-- Memuat Engine Skrip Tailwind -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Area Layar Hitam (Gelap) Demo Responsif -->
<div class="bg-slate-900 p-4 md:p-8 min-h-[400px] flex items-center justify-center font-sans">
  
  <!-- JIKA LAYAR HP (Default tanpa awalan)  -> Kolom Berbaris Kebawah (flex-col) 
       JIKA LAYAR PC (awalan md:) -> Menyamping Saling Tarik (flex-row, items-center) -->
  <div class="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-sm md:max-w-4xl w-full flex flex-col md:flex-row transition-all duration-500">
    
    <!-- GAMBAR: Di HP jadi kotak (h-48), di PC jadi tiang tinggi (h-auto w-1/2) -->
    <div class="h-48 md:h-auto md:w-1/2 overflow-hidden shrink-0">
      <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" alt="Villa Modern" class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700">
    </div>

    <!-- KONTEN TEKS: Pindah dari pinggiran kecil (p-6) ke luang megah (p-8 lg:p-12) -->
    <div class="p-6 md:p-8 lg:p-12 md:w-1/2 flex flex-col justify-center">
      <div class="uppercase tracking-wide text-sm text-indigo-500 font-semibold mb-1">Hunian Eksklusif</div>
      
      <!-- JUDUL: text-xl di HP, membesar jadi 2xl di tablet, dan 3xl di monitor lebar -->
      <a href="#" class="block mt-1 text-xl sm:text-2xl lg:text-3xl leading-tight font-extrabold text-slate-900 hover:underline">
        Minimalis Tropis Ubud Resor
      </a>
      
      <!-- DESKRIPSI -->
      <p class="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed hidden sm:block">
        Merasakan pelukan semilir angin di hunian kontemporer tanpa dinding kaca yang menyesakkan nafas. Perpaduan beton industrial berkalibrasi kayu jati solid.
      </p>

      <div class="mt-6 flex flex-col sm:flex-row gap-3">
        <!-- TOMBOL: Di HP menuhin layar ke samping, Di PC sebelahan! -->
        <button class="w-full sm:w-auto text-center bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition">Booking Instan</button>
        <button class="w-full sm:w-auto text-center border-2 border-slate-200 text-slate-700 font-bold py-3 px-6 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition">Konsultasi WA</button>
      </div>
    </div>
    
  </div>
</div>`;

  return (
    <>
      <h1>Bab 4: Rahasia Responsif (Mobile-First)</h1>
      <p>
        Membuat Layout di CSS memakan puluhan baris. Membuatnya kembali Rapi di
        tampilan Layar Smartphone yang sempit (Responsive Media Query) memakan
        waktu 10 Jam tambahan.
        <strong>Kecuali kalau menggunakan Tailwind!</strong>
      </p>

      <h2>Prinsip "Mobile First" yang Wajib Dipatuhi</h2>
      <p>
        Di Tailwind,{" "}
        <b>
          semua utility kelas awal (tanpa awalan rasio apapun) 100% diasumsikan
          hanya berlaku bagi penglihatan layar HP (Handphone Kecil)
        </b>
        !
      </p>
      <ul>
        <li>
          <code>text-center</code> = Berlaku sentris di HP.
        </li>
        <li>
          <code>flex-col</code> = Elemen berderet dari atas ke bawah ditumpuk
          numpuk di dalam layar HP.
        </li>
      </ul>

      <h2>
        Awalan <i>(Prefix)</i> Pemutus Rantai Tampilan Layar Lebar
      </h2>
      <p>
        Untuk membengkokkan / menimpa perintah awal HP menjadi melebar ke
        samping bagi penonton di Layar Tablet ke atas (seperti Monitor PC),
        pakai senjata awalan ukuran layar seperti <code>md:</code> dan{" "}
        <code>lg:</code>.
      </p>
      <ul>
        <li>
          <code>
            <b>sm:</b>
          </code>{" "}
          = Modifikasi hanya mulai aktif Jika Layar Minimal melebar <b>640px</b>{" "}
          (Phablet / Tablet).
        </li>
        <li>
          <code>
            <b>md:</b>
          </code>{" "}
          = Mulai aktif Jika Layar Minimal <b>768px</b> (iPad Posisi Normal).
        </li>
        <li>
          <code>
            <b>lg:</b>
          </code>{" "}
          = Mulai aktif Jika Layar Minimal <b>1024px</b> (Layar Laptop 13-14
          inch ke atas).
        </li>
      </ul>

      <InfoBox type="tip" title="Membaca Mantra Resposif Kombinasi">
        Mari translasikan kelas sakti ini: <br />
        👉 <code className="font-bold">w-full md:w-1/2 lg:w-1/3</code>
        <br />
        <br />
        <b>Terjemahan Bebas:</b> "Hai Kartu Benda. Bila ditonton di HP
        (default), rentangkan badanmu penuhi layar 100% (w-full). TAPI.. andai
        kamu diakses di Tablet Besar (md), bagilah dirimu jadi Sebelah-Sebelah
        (w-1/2 / Lebar 50%). DAN andai saja di lihat pakai Laptop Layar Lebar
        Sultan (lg), rapatkan pelukanmu jadi Mengecil Sepertiga Porsi Layar Saja
        (w-1/3 / Lebar 33%)".
      </InfoBox>

      <InteractiveCodeEditor initialCode={responsiveCode} hidePreview={false} />

      <p>
        <span className="text-xl">🔥</span>{" "}
        <strong>PERHATIKAN CONTOH DI ATAS:</strong> Mainkan seret (geser)
        tarikan pemanjangan <i>Preview Live Iframe</i> di atas ke arah kiri dan
        kanan layar. Saksikan bagaimana bentuk gambarnya dari asalnya panjang 1
        kolom saat terjepit, seketika "Mekar" menempati lajur sebelahnya
        bagaikan dua kolom ganda saat ruang diizinkan!
      </p>
    </>
  );
}
