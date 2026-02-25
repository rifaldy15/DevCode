import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function LayoutGrid() {
  const gridHtmlContext = `<!-- Struktur dasar grid -->
<div class="grid-container">
  <div class="grid-item">1</div>
  <div class="grid-item">2</div>
  <div class="grid-item">3</div>
  <div class="grid-item">4</div>
  <div class="grid-item">5</div>
  <div class="grid-item">6</div>
</div>

<style>
/* CSS bawaan untuk styling visual kotak */
.grid-container {
  background-color: #f1f5f9;
  padding: 10px;
  border-radius: 8px;
}
.grid-item {
  background-color: #3b82f6;
  color: white;
  padding: 20px;
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  border-radius: 6px;
}
</style>`;

  const basicGridCode = `.grid-container {
  display: grid;
  grid-template-columns: 100px 100px 100px; /* Membuat 3 baris turun menyamping masing-masing 100px */
  grid-template-rows: auto auto; /* Tinggi 2 baris kebawah akan otomatis mengikuti konten */
  gap: 16px; /* Memberi jarak sela-sela antar kotak */
}`;

  const frGridCode = `/* CSS Grid Unit Fraksi (fr) */
.grid-container {
  display: grid;
  /* Membagi rata ruangan menjadi 3 kolom secara fleksibel dan proporsional */
  grid-template-columns: 1fr 1fr 1fr;
  /* Aturan di atas dapat disingkat menggunakan fungsi repeat: */
  /* grid-template-columns: repeat(3, 1fr); */
  gap: 12px;
}`;

  const positionGridContext = `<!-- Struktur layout aplikasi web klasik -->
<div class="app-layout">
  <div class="item-header">HEADER</div>
  <div class="item-sidebar">SIDEBAR</div>
  <div class="item-konten">KONTEN UTAMA</div>
</div>

<style>
.app-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 60px 200px;
  gap: 10px;
  background-color: #f1f5f9;
  padding: 10px;
}
.app-layout > div {
  background-color: #10b981;
  color: white;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
}
</style>`;

  const positionGridCode = `/* Cobalah bereksperimen mengubah-ubah luas blok di bawah ini */

.item-header {
  grid-column: 1 / 4; /* Merentang dari garis titik awal sampai sisi akhir (memenuhi dinding-ke-dinding) */
}

.item-sidebar {
  grid-row: 2 / 3; /* Turun pada baris kedua dan tertahan di sana */
}

.item-konten {
  /* Menyingkat posisi grid: baris mulai / kolom mulai / baris selesai / kolom selesai */
  grid-area: 2 / 2 / 3 / 4; 
}`;

  const areaGridContext = `<!-- Struktur layout template areas -->
<div class="grid-container">
  <div class="header">HEADER</div>
  <div class="sidebar">SIDEBAR MENU</div>
  <div class="konten">KONTEN BERITA</div>
  <div class="footer">FOOTER BAWAH</div>
</div>

<style>
.grid-container > div {
  padding: 20px;
  color: white;
  font-weight: bold;
  text-align: center;
  border-radius: 4px;
}
.header { background: #f43f5e; }
.sidebar { background: #8b5cf6; }
.konten { background: #14b8a6; }
.footer { background: #64748b; }
</style>`;

  const areaGridCode = `.grid-container {
  display: grid;
  gap: 8px;
  
  /* Cukup 'menggambar' pola layout kamu di sini! */
  grid-template-areas:
    "header  header  header"
    "sidebar konten  konten"
    "footer  footer  footer";
}

/* Memetakan kotak anak-anak dengan id area di atas */
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.konten  { grid-area: konten; }
.footer  { grid-area: footer; }`;

  return (
    <>
      <h1>CSS Grid: Layout Modern Dua Dimensi</h1>
      <p>
        Jika Flexbox sangat piawai dalam menangani layout satu arah (sebaris
        atau sekolom), <strong>CSS Grid Layout</strong> adalah raja dalam
        menangani layout dua dimensi (baris <strong>dan</strong> kolom
        sekaligus). CSS Grid memberikan kendali penuh untuk membuat layout yang
        kompleks dari mendesain kerangka utuh halaman web hingga struktur galeri
        foto.
      </p>

      <h2>Membuat Grid Container</h2>
      <p>
        Sama seperti Flexbox, semuanya dimulai dari elemen induk (container)
        dengan menambahkan <code>display: grid;</code>.
      </p>

      <InteractiveCodeEditor
        initialCode={basicGridCode}
        language="css"
        htmlContext={gridHtmlContext}
      />

      <h2>Unit Fraksi (fr)</h2>
      <p>
        CSS Grid mengenalkan unit ukuran baru yang bernama <code>fr</code>{" "}
        (fraction/pecahan). Unit ini membagi "sisa ruang" yang tersedia tanpa
        perlu kita menghitung persentase piksell secara manual.
      </p>

      <InteractiveCodeEditor
        initialCode={frGridCode}
        language="css"
        htmlContext={gridHtmlContext}
      />

      <h2>Mengatur Posisi Grid Items</h2>
      <p>
        Keistimewaan CSS Grid adalah kamu dapat mengatur posisi item
        anak-anaknya agar merentang (span) menyeberangi beberapa kolom atau
        baris.
      </p>

      <InteractiveCodeEditor
        initialCode={positionGridCode}
        language="css"
        htmlContext={positionGridContext}
      />

      <InfoBox type="info" title="Penting: Konsep Garis Grid (Grid Lines)">
        Harap diingat, penomoran pada <code>grid-column</code> bukanlah nomor
        kolomnya, melainkan <strong>garis pembatasnya</strong>. Jadi, jika kamu
        punya 3 kolom, artinya ada 4 garis penanda (garis awal #1, garis tengah
        #2, dst, hingga garis akhir #4).
      </InfoBox>

      <h2>Grid Template Areas</h2>
      <p>
        Salah satu fitur CSS Grid paling keren adalah kamu bisa mendesain layout
        hanya dengan "menggambar" polanya menggunakan teks visual.
      </p>

      <InteractiveCodeEditor
        initialCode={areaGridCode}
        language="css"
        htmlContext={areaGridContext}
      />

      <p>
        Kode di atas sangat intuitif, bisa dipahami hanya dengan membacanya
        sekilas! Itulah kekuatan sesungguhnya dari CSS Grid.
      </p>

      <h2>Flexbox atau CSS Grid?</h2>
      <ul>
        <li>
          Gunakan <strong>Flexbox</strong> untuk tata letak komponen-komponen
          mikro dalam skala kecil, menyejajarkan form ke tengah, atau menyebar
          menu navigasi secara horizontal.
        </li>
        <li>
          Gunakan <strong>CSS Grid</strong> ketika ingin membuat kerangka utama
          / kerangka makro web kamu secara arsitektural utuh.
        </li>
        <li>
          <strong>Faktanya:</strong> Developer pro selalu menggabungkan
          keduanya. Sebuah CSS Grid untuk layout utama <i>page</i>, lalu Flexbox
          digunakan pada masing-masing "kamar" item.
        </li>
      </ul>
    </>
  );
}
