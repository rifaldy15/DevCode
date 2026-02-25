import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function LayoutFlexbox() {
  const flexContext = `<!-- Struktur HTML yang akan di-style -->
<div class="container">
  <div class="item" style="background:#ef4444;">1</div>
  <div class="item" style="background:#3b82f6;">2</div>
  <div class="item" style="background:#10b981;">3</div>
</div>

<style>
/* CSS bawaan agar item terlihat bagus */
.container { 
  background: #f1f5f9; 
  padding: 10px; 
  border-radius: 8px;
  min-height: 150px; /* Lebar area kontainer */
}
.item { 
  color: white; 
  padding: 15px 30px; 
  margin: 5px; 
  font-weight: bold; 
  font-size: 20px;
  border-radius: 4px;
}
</style>`;

  const basicFlexCode = `.container {
  display: flex;
}

/* Semua item biru/merah/hijau di atas langsung sejajar horizontal! */`;

  const justifyCode = `.container {
  display: flex;
  justify-content: center; /* Meratakan ke tengah secara horizontal */
  
  /* Coba ubah "center" menjadi: 
     flex-start, flex-end, space-between, atau space-around */
}`;

  const alignCode = `.container {
  display: flex;
  align-items: center; /* Meratakan ke tengah vertikal */
  
  /* Coba ubah "center" menjadi: flex-start atau flex-end */
}`;

  return (
    <>
      <h1>Flexbox Layout: Menyusun Elemen dengan Mudah</h1>
      <p>
        Sebelum Flexbox (Flexible Box) ada, developer web biasanya menggunakan
        teknik <i>float</i> atau <i>positioning</i> untuk membuat layout. Proses
        tersebut sangat merepotkan, terutama jika ingin membuat elemen berada
        persis di tengah (vertikal dan horizontal). Flexbox hadir untuk
        menyelesaikan masalah tersebut!
      </p>

      <h2>Konsep Dasar Flexbox</h2>
      <p>
        Model layout Flexbox terdiri dari dua bagian utama:{" "}
        <strong>Flex Container</strong> (elemen pembungkus induk) dan{" "}
        <strong>Flex Items</strong> (elemen-elemen anak di dalamnya).
      </p>
      <p>
        Untuk mulai menggunakan Flexbox, kita hanya perlu menambahkan properti{" "}
        <code>display: flex;</code> pada elemen <i>container</i>.
      </p>

      <InteractiveCodeEditor
        initialCode={basicFlexCode}
        language="css"
        htmlContext={flexContext}
      />

      <h2>Properti untuk Flex Container (Induk)</h2>

      <h3>1. flex-direction</h3>
      <p>
        Menentukan sumbu utama (main axis) kolom atau baris tempat elemen anak
        diletakkan. Coba tambahkan <code>flex-direction: column;</code> pada
        container di atas.
      </p>
      <ul>
        <li>
          <code>row</code> (default): Kiri ke kanan.
        </li>
        <li>
          <code>row-reverse</code>: Kanan ke kiri.
        </li>
        <li>
          <code>column</code>: Atas ke bawah (seperti susunan paragraf biasa).
        </li>
        <li>
          <code>column-reverse</code>: Bawah ke atas.
        </li>
      </ul>

      <h3>2. justify-content</h3>
      <p>
        Mengatur perataan (alignment) elemen di sepanjang{" "}
        <strong>sumbu utama</strong> (horizontal, jika flex-direction adalah
        row).
      </p>

      <InteractiveCodeEditor
        initialCode={justifyCode}
        language="css"
        htmlContext={flexContext}
      />

      <h3>3. align-items</h3>
      <p>
        Mengatur perataan elemen di sepanjang{" "}
        <strong>sumbu silang / cross axis</strong> (vertikal, jika
        flex-direction adalah row).
      </p>

      <InteractiveCodeEditor
        initialCode={alignCode}
        language="css"
        htmlContext={flexContext}
      />

      <h3>4. flex-wrap</h3>
      <p>
        Secara default, Flexbox akan mencoba memaksa semua item masuk ke dalam
        satu baris, meskipun elemen anak harus menyusut.{" "}
        <code>flex-wrap: wrap;</code> memungkinkan item untuk turun ke baris
        baru jika ruang sudah tidak cukup.
      </p>

      <InfoBox type="tip" title="Resep Ajaib Rata Tengah">
        Dulu, membuat sebuah elemen kotak berada di posisi tengah layar secara
        sempurna adalah mimpi buruk. Dengan Flexbox, kamu cuma butuh 3 baris
        kode ini pada container-nya:
        <br />
        <br />
        <code>display: flex;</code>
        <br />
        <code>justify-content: center;</code>
        <br />
        <code>align-items: center;</code>
      </InfoBox>

      <h2>Properti untuk Flex Items (Anak)</h2>

      <h3>1. flex-grow</h3>
      <p>
        Menentukan seberapa besar item akan "tumbuh" (meregang) secara
        proporsional untuk mengisi sisa ruang kosong di dalam container. Nilai
        defaultnya adalah <code>0</code>.
      </p>

      <h3>2. flex-shrink</h3>
      <p>
        Menentukan seberapa banyak item akan "menyusut" jika tidak ada cukup
        ruang di dalam container. Nilai defaultnya adalah <code>1</code>.
      </p>

      <h3>3. flex-basis</h3>
      <p>
        Menentukan ukuran awal elemen sebelum ruang ekstra didistribusikan.
        Mirip seperti <code>width</code> atau <code>height</code>, tapi lebih
        disesuaikan untuk sistem flex.
      </p>

      <h2>Kesimpulan Pendek</h2>
      <p>
        Gunakan Flexbox ketika kamu ingin menyusun sekumpulan item dalam satu
        dimensi: Entah itu sebuah baris lurus (seperti menu navigasi) atau kolom
        (seperti daftar list konten).
      </p>
    </>
  );
}
