import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function CSSModern() {
  const varContext = `<!-- Demo Variabel CSS -->
<div class="kartu-artikel">
  <h2 class="judul-artikel">Pentingnya Pemrograman</h2>
  <p style="color: var(--warna-teks-dasar);">Dunia teknologi berkembang pesat...</p>
</div>

<style>
body { background: #f8fafc; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
</style>`;

  const varCode = `/* 1. Mendeklarasikan Variabel di Global Root */
:root {
  --warna-utama: #10b981; /* Coba ubah hijau ini jadi #FF6B00 (Orange) */
  --warna-teks-dasar: #333333;
  --jarak-kerenggangan: 30px;
  --sudut-membundar: 16px;
}

/* 2. Memanggil dan Memakai nilai variabelnya pada benda manapun */
.kartu-artikel {
  background-color: var(--warna-utama);
  padding: var(--jarak-kerenggangan);
  border-radius: var(--sudut-membundar);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
  max-width: 400px;
}

.judul-artikel {
  color: white;
  margin-top: 0;
}`;

  const glassContext = `<!-- Demo Glassmorphism -->
<div class="background-pemandangan">
  <div class="kotak-kaca">
    <h2>Kartu Kaca Berembun</h2>
    <p>Lihatlah bagaimana latar belakang gunung memburam di balik kartu ini!</p>
  </div>
</div>

<style>
body { margin: 0; }
.background-pemandangan {
  background-image: url('https://images.unsplash.com/photo-1506744626753-1fa44df31c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.kotak-kaca h2 { margin-top: 0; color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.3); }
.kotak-kaca p { color: white; font-weight: 500; text-shadow: 0 1px 2px rgba(0,0,0,0.3); }
</style>`;

  const glassCode = `.kotak-kaca {
  width: 80%;
  max-width: 400px;
  padding: 40px;
  border-radius: 20px;
  
  /* Inti dari Glassmorphism */
  background-color: rgba(255, 255, 255, 0.15); 
  
  /* Kaca akan melebur dan mem-buramkan-blur elemen yang tertimpa persis di baliknya */
  backdrop-filter: blur(12px); 
  -webkit-backdrop-filter: blur(12px); /* Support untuk browser Safari */
  
  border: 1px solid rgba(255, 255, 255, 0.3); /* Sempadan transparan */
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}`;

  return (
    <>
      <h1>CSS Modern (CSS Variabel & Fitur Baru)</h1>
      <p>
        Jika dulu kamu terbiasa koding dan mengubah 20 baris script warna Hex
        jika ada revisi desain dari bos di detik-detik akhir jam kerja. Kini,
        dunia web modern merampingkannya dengan segudang perbaikan masif dari
        mesin standarisasi CSS level 3 (CSS3) hingga utilitas CSS4 modern.
      </p>

      <h2>Custom Properties (CSS Variables)</h2>
      <p>
        Sama seperti variabel <code>X = 10;</code> dalam ilmu matematika
        terapan, kini kita bisa mendaftarkan satu nilai untuk menjadi nama
        alias. Fitur inilah yang paling memungkinkan adanya sistem mode
        terang/gelap (Dark/Light Mode) paling instan dalam semalam.
      </p>

      <InteractiveCodeEditor
        initialCode={varCode}
        language="css"
        htmlContext={varContext}
      />

      <InfoBox type="tip" title="Mudahnya Mengubah Tema">
        Dengan menyusun komponennya seperti ini, jika ada kampanye warna
        perusahaan berubah dari Jingga (Orange) menjadi Biru (#0066FF), Kamu tak
        perlu menggunakan alat "FIND AND REPLACE". Cukup sebaris kode variabel{" "}
        <code>--warna-utama</code> diganti, semua komponen seketika tunduk
        menjadi ungu.
      </InfoBox>

      <h2>Pseudo-classes: Status Spesifik</h2>
      <p>
        Sebuah kelas sisipan tanpa harus terdaftar di atribut Class element.
        Merupakan detektor reaktif mengenai hal spesifik dari User. Misalnya,
      </p>

      <ul>
        <li>
          <code>:hover</code> Saat dilintasi panah tetikus (mouse-cursor).
        </li>
        <li>
          <code>:active</code> Saat sedang di-klik kiri tahan atau tertekan di
          layar kapasitif HP.
        </li>
        <li>
          <code>:focus</code> Saat menjadi tujuan sorotan keyboard <i>field</i>{" "}
          (Bila kamu ketik Tab pada kibord, elemennya menyala biru).
        </li>
        <li>
          <code>:nth-child(odd)</code> Menerapkan zebra lirik selang seling di
          deretan data tabel yang genap atau ganjil. Sangat mengefisien tenaga!
        </li>
      </ul>

      <h2>Glassmorphism: UI/UX Kontemporer </h2>
      <p>
        Fitur mutakhir seperti gaya desain kaca <i>frosted glass</i> ala desain
        iOS.
      </p>

      <InteractiveCodeEditor
        initialCode={glassCode}
        language="css"
        htmlContext={glassContext}
      />

      <h2>Subgrid</h2>
      <p>
        Dulu anak yang ada di dalam grid tak peduli dengan{" "}
        <i>grid column lines</i> orang tuanya. Kehadiran CSS{" "}
        <code>subgrid</code> (fitur revolusioner terbaru di akhir tahun dekade
        sekarang) menjadikan kartu kotak produk membagi layout sejajarnya
        menjadi rata, baik foto, judul, serta tombol Buy di sebelah kiri setali
        rata hingga tombol paling kanan dengan otomatis mengikuti ukuran
        terbesar saudaranya.
      </p>
    </>
  );
}
