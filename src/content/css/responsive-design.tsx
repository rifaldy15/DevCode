import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function ResponsiveDesign() {
  const metaCode = `<meta name="viewport" content="width=device-width, initial-scale=1.0">`;

  const mediaHtmlContext = `<!-- Struktur Kotak untuk di-resize warnanya -->
<div class="container">
  Lebar Kotak Ini akan berubah sesuai dengan aturan Media Query yang diketikkan di editor!
</div>

<style>
body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #e2e8f0; margin: 0; }
.container {
  background-color: #3b82f6; /* Biru default */
  color: white;
  font-weight: bold;
  text-align: center;
  border-radius: 8px;
  transition: all 0.3s ease;
  box-sizing: border-box;
}
</style>`;

  const mediaCode = `/* Gaya default (Mobile First Approach) */
.container {
  width: 90%;
  padding: 16px;
  background-color: #ef4444; /* Merah untuk Mobile */
}

/* Jika lebar layar iframe minimal 500px, gaya akan tertimpa menjadi ini: */
@media screen and (min-width: 500px) {
  .container {
    width: 450px;
    padding: 32px;
    background-color: #10b981; /* Jawab Hijau jika mekar */
  }
}`;

  const imgHtmlContext = `<!-- Menampilkan seekor anak anjing dalam kotak yang bisa merenggang -->
<div class="bungkus-gambar" style="width: 50vw; border: 4px dashed #64748b; padding: 10px;">
  <img src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Anjing Lucu">
</div>`;

  const imgCode = `img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}

/* Gambar anjing di atas akan selalu mengecil otomatis tanpa memecah kotak luarnya (kotak bergaris-garis), berkat max-width 100% */`;

  return (
    <>
      <h1>Responsive Web Design: Tampil Sempurna di Semua Layar</h1>
      <p>
        Di era modern, sebagian besar pengunjung website mengakses internet
        menggunakan perangkat <i>mobile</i> (smartphone) dan tablet. Jika
        website kamu hanya optimal di layar desktop, tulisan akan terlalu kecil,
        tombol sulit di-klik, dan gambar mungkin melebihi layar.{" "}
        <strong>Responsive Web Design (RWD)</strong> adalah pendekatan untuk
        memastikan website beradaptasi secara otomatis pada semua ukuran layar.
      </p>

      <h2>ViewPort Meta Tag</h2>
      <p>
        Syarat paling mendasar sebelum menulis kode CSS responsif adalah
        menyertakan meta tag viewport di bagian <code>&lt;head&gt;</code> HTML
        kamu.
      </p>

      <InteractiveCodeEditor initialCode={metaCode} hidePreview={true} />

      <p>
        Meta tag di atas memberi tahu browser untuk menyesuaikan lebar layar
        sesuai ukuran perangkat (bukan mem-zoom out keseluruhan halaman seperti
        versi desktop desktop utuh).
      </p>

      <h2>Media Queries</h2>
      <p>
        <strong>Media Queries</strong> adalah fitur sakti CSS yang memungkinkan
        kamu menerapkan aturan gaya berbeda bergantung pada kondisi
        tertentu—biasanya ukuran layar dari pengunjung.
      </p>

      <InteractiveCodeEditor
        initialCode={mediaCode}
        language="css"
        htmlContext={mediaHtmlContext}
      />

      <InfoBox type="tip" title="Pendekatan Mobile-First vs Desktop-First">
        <strong>Mobile-first (Sangat disarankan):</strong> Menulis kodenya dari
        sudut pandang HP (resolusi terkecil) dengan gaya normal, lalu membesar
        menggunakan <code>min-width</code>.
        <br />
        <br />
        <strong>Desktop-first:</strong> Menulis desain yang utuh terlebih
        dahulu, lalu di-pangkas ke bawah menggunakan <code>max-width</code>.
      </InfoBox>

      <h2>Satuan Ukuran Relatif (Relative Units)</h2>
      <p>
        Ketika mendesain web responsif, kamu sebaiknya mengurangi penggunaan
        satuan kaku mutlak seperti piksel (<code>px</code>). Alih-alih, gunakan
        persentase proporsional:
      </p>
      <ul>
        <li>
          <code>%</code>: Seberapa persen ruang dari lebar elemen induknya
          (container).
        </li>
        <li>
          <code>vw</code> (Viewport Width): Seberapa persentase dari keseluruhan
          lebar layar asli (bukan lebar kontainer). <code>100vw</code> berarti
          layar diisi menyamping sepenuhnya.
        </li>
        <li>
          <code>vh</code> (Viewport Height): Seberapa tinggi dari tinggi layar
          gadget. <code>100vh</code> sangat sering dipakai untuk membuat layar
          depan seperti Section Homepage yang selalu penuh persis menutupi batas
          atas hingga bawah.
        </li>
        <li>
          <code>em</code> dan <code>rem</code>: Untuk ukuran font yang adaptif.
        </li>
      </ul>

      <h2>Gambar Responsif (Fluid Images)</h2>
      <p>
        Pernah melihat gambar yang malah memotong layout ke sebelah kanan hingga
        halaman menjadi error? Kunci mengatasinya sangat mudah dengan mengatur
        parameter khusus pada CSS.
      </p>

      <InteractiveCodeEditor
        initialCode={imgCode}
        language="css"
        htmlContext={imgHtmlContext}
      />

      <h2>Penggunaan Framework Modern Sehari-hari</h2>
      <p>
        Dalam kenyataan sehari-hari bekerja, developer sekarang jarang menyusun
        setiap breakpoint dari awal. Kami menggunakan utilitas sistem (seperti
        Tailwind CSS) atau Framework (seperti Bootstrap) di mana membuat
        komponen grid responsif (1 kolom di HP, 2 baris di Tablet, 4 blok di
        Monitor lebar) hanya memerlukan sebaris deklarasi praktis.
      </p>
    </>
  );
}
