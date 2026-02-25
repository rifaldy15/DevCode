import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function AnimasiDanTransisi() {
  const btnContext = `<!-- Arahkan mouse-mu ke atas tombol ini! -->
<button class="tombol-merah">Arahkan Mouse Kesini</button>

<style>
body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #e2e8f0; margin: 0; }
button { font-size: 18px; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }
</style>`;

  const btnCode = `/* Kode Tombol Dasar */
.tombol-merah {
  background-color: blue;
  color: white;
  padding: 15px 30px;
  
  /* Atur transisi: warna latar berubah dalam 0.3 detik dengan efek transisi yang lambat mereda */
  transition: background-color 0.3s ease-in-out; 
}

/* Saat mouse diarahkan (hover), terapkan perubahan ini */
.tombol-merah:hover {
  background-color: red; /* Biru -> Merah perlahan dalam 0.3s */
}`;

  const cardContext = `<!-- Arahkan mouse-mu ke atas kartu! -->
<div class="card">
  Kartu Identitas
</div>

<style>
body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f8fafc; margin: 0; }
.card { 
  background: white; 
  padding: 40px; 
  border-radius: 12px; 
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  font-weight: bold;
  font-size: 20px;
  color: #334155;
  cursor: pointer;
}
</style>`;

  const cardCode = `.card {
  /* cubic-bezier memberikan efek pantulan elastis sedikit di ujung animasi */
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.card:hover {
  /* Menggeser fisik kartu ke atas sejauh 15px lalu membesarkannya sebesar 5% */
  transform: translateY(-15px) scale(1.05); 
}`;

  const bellContext = `<!-- Bell Berayun -->
<div class="pembungkus">
  <div class="ikon-bel">🔔</div>
</div>

<style>
body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #1e293b; margin: 0; }
.ikon-bel { font-size: 80px; transform-origin: top center; }
</style>`;

  const bellCode = `/* 1. Mendaftarkan aturan skenario cerita animasinya dulu */
@keyframes goyangKananKiri {
  0%   { transform: rotate(0deg); }
  25%  { transform: rotate(25deg); }
  75%  { transform: rotate(-25deg); }
  100% { transform: rotate(0deg); }
}

/* 2. Mengaitkan animasi ke elemen */
.ikon-bel {
  display: inline-block;
  /* (Nama-animasi) (Durasi-waktu) (Sifat-perulangan) */
  animation: goyangKananKiri 0.6s infinite ease-in-out; 
}`;

  return (
    <>
      <h1>Animasi & Transisi: Menghidupkan Website</h1>
      <p>
        Sebuah website yang statis sering terasa kaku dan membosankan. Namun,
        fitur CSS Animations dan Transitions mampu menambahkan gerakan halus
        pada elemen—mulai dari membesarnya tombol ketika tombol itu diarahkan
        pointer mouse, hingga objek yang berputar penuh secara kompleks.
        Semuanya dapat kamu sulap dengan bahasa CSS.
      </p>

      <h2>Transitions (Transisi)</h2>
      <p>
        Transisi mengubah properti CSS secara mengalir dan perlahan selama waktu
        tertentu (jeda durasi), alih-alih terjadi mendadak atau ter-snap
        seketika. Biasanya Transisi diaktifkan saat <i>state</i> (keadaan)
        sebuah elemen berubah.
      </p>

      <p>Syarat transisi membutuhkan:</p>
      <ul>
        <li>
          Properti apa yang mau diubah (contohnya properti lebar background,
          warna).
        </li>
        <li>Berapa lama waktu animasi berjalan (contohnya setengah detik).</li>
      </ul>

      <InteractiveCodeEditor
        initialCode={btnCode}
        language="css"
        htmlContext={btnContext}
      />

      <InfoBox
        type="tip"
        title="Shorthand Transition (Semua Properti Sekaligus)">
        Bila punya beberapa properti warna teks dan border color sekaligus, kamu
        cukup menggantinya dengan: <code>transition: all 0.5s ease;</code>.
      </InfoBox>

      <h2>Transform Options</h2>
      <p>
        Ada kalanya kamu tidak mau merubah warna saja, melainkan ingin menggeser
        posisi fisik, memutar rotasi, atau merubah ukuran asli elemen. Untuk
        itulah ada properti khusus bernama <code>transform</code>.
      </p>

      <ul>
        <li>
          <code>scale(1.2)</code> : Memperbesar benda menjadi 120%.
        </li>
        <li>
          <code>translateX(50px)</code> : Menggeser elemen secara horizontal
          sejauh 50px dari titik aslinya.
        </li>
        <li>
          <code>rotate(45deg)</code> : Memutar benda.
        </li>
      </ul>

      <InteractiveCodeEditor
        initialCode={cardCode}
        language="css"
        htmlContext={cardContext}
      />

      <h2>Keyframe Animations</h2>
      <p>
        Transisi hanya berlaku untuk mengontrol jalannya "Status A Ke Status B".
        Bila kamu punya siklus perulangan gerak multi langkah (Titik A -&gt; B
        -&gt; C -&gt; Balik ke B lagi -&gt; A), inilah tugas CSS Keyframe
        Animation!
      </p>
      <p>Kita buat skenario lonceng berayun bolak balik:</p>

      <InteractiveCodeEditor
        initialCode={bellCode}
        language="css"
        htmlContext={bellContext}
      />

      <InfoBox type="info" title="Performa Terbaik">
        Hingga saat ini, pergerakan properti CSS seperti <code>margin</code>,{" "}
        <code>top</code>, <code>width</code>, dapat membuat lag dan rendering
        layout melambat pada HP. Selalu gunakan properti <code>transform</code>{" "}
        (translate, scale) dan <code>opacity</code> karena ini dijalankan secara{" "}
        <i>Hardware Accelerated</i> (dibantu GPU atau kartu grafis HP).
      </InfoBox>
    </>
  );
}
