import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";
import { InteractiveCodeEditor } from "@/components/materi/InteractiveCodeEditor";

export default function LayoutSpacing() {
  const spacingCode = `<!-- Script instalasi Engine Tailwind (diperlukan untuk penampil mini Iframe) -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- CONTAINER UTAMA -->
<!-- min-h-screen : Buat tameng tinggi sepantaran Layar -->
<div class="bg-gray-100 min-h-screen p-8 flex flex-col justify-center items-center">
  
  <h2 class="text-2xl font-bold mb-6 text-gray-800">Manajemen Ruang Jarak & Flexbox</h2>

  <div class="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
    
    <!-- DEMO JAGA JARAK (Padding & Margin) -->
    <!-- m-4 (Margin keliling), p-4 (Padding ruang dalam keliling) -->
    <!-- mt-2 (Margin Top), pb-4 (Padding Bottom) -->
    <div class="bg-blue-100 border-2 border-blue-400 p-4 mb-8 text-blue-800 text-center font-semibold">
      Kotak dengan p-4 (Padding 16px) keliling dan mb-8 (Margin-bawah 32px)
    </div>

    <!-- DEMO FLEXBOX -->
    <h3 class="text-lg font-bold mb-4 text-gray-700 shrink-0 border-b pb-2">Keranjang Belanja Flexbox</h3>
    
    <!-- flex : Aktifkan sihir sejajar -->
    <!-- items-center : Vertikal rata tengah -->
    <!-- justify-between : Melemparkan kedua benda saling menjauh kiri-kanan -->
    <!-- gap-4 : Memastikan ada celah udara jika mentok berdekatan -->
    
    <div class="flex items-center justify-between bg-slate-50 p-3 rounded border mb-3 hover:bg-slate-100 transition-colors">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-gray-200 rounded-md overflow-hidden shrink-0">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80" alt="Headphone" class="w-full h-full object-cover">
        </div>
        <div>
          <h4 class="font-bold text-gray-800 text-sm">Headphone Senyap</h4>
          <p class="text-xs text-gray-500">Elektronik</p>
        </div>
      </div>
      
      <div class="font-bold text-emerald-600">Rp 450.000</div>
    </div>

    <!-- Ulangi Elemen yang Sama -->
    <div class="flex items-center justify-between bg-slate-50 p-3 rounded border hover:bg-slate-100 transition-colors">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-gray-200 rounded-md overflow-hidden shrink-0">
          <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=100&q=80" alt="Kamera" class="w-full h-full object-cover">
        </div>
        <div>
          <h4 class="font-bold text-gray-800 text-sm">Kamera Instan</h4>
          <p class="text-xs text-gray-500">Kamera Mungil</p>
        </div>
      </div>
      
      <div class="font-bold text-emerald-600">Rp 1.250.000</div>
    </div>

  </div>
</div>`;

  return (
    <>
      <h1>Bab 2: Tata Letak (Layout) & Spacing</h1>
      <p>
        Inti terpenting belajar CSS adalah bagaimana memposisikan kotak-kotak
        HTML Anda tidak saling tumpang tindih berantakan. Tailwind mengatasi
        rintangan tersulit CSS Grid dan Flexbox menjadi permainan susun kata
        yang sangat logis bagaikan berbahasa Inggris biasa.
      </p>

      <h2>Sistem Spasi Skala 4 (The 4-Point Grid)</h2>
      <p>
        Tailwind memiliki ukuran metrik yang tidak asal-asalan sembarang piksel
        murni, namun mereka sangat taat dengan pedoman rasio{" "}
        <b>kelipatan 4 piksel / (0.25rem)</b>. Ini alasannya desain pengguna
        Tailwind selalu terlihat estetik proporsional di mata pelukis/desainer.
      </p>
      <ul>
        <li>
          <code>p-1</code> artinya Padding 4px (1 x 4)
        </li>
        <li>
          <code>m-2</code> artinya Margin 8px (2 x 4)
        </li>
        <li>
          <code>mt-4</code> artinya Margin-Top / Celah atas 16px (4 x 4)
        </li>
        <li>
          <code>px-8</code> artinya Padding Sumbu X Kiri-Kanan sebesar 32px (8 x
          4)
        </li>
      </ul>
      <p>
        Singkatan arah kompasnya: <b>t (top/atas)</b>, <b>b (bottom/bawah)</b>,{" "}
        <b>l (left/kiri)</b>, <b>r (right/kanan)</b>. Sumbu horizontal disingkat{" "}
        <b>x</b>, vertikal disingkat <b>y</b>.
      </p>

      <InfoBox type="info" title="Dimensi W & H">
        Aturan rasio pengali ke 4 ini juga diturunkan di dalam sistem pengaturan
        Lebar Kotak (Width/w) dan Tinggi Kotak (Height/h).
        <br />
        <br />
        Contoh: Mengatur stempel foto berukuran 48x48 piksel, kita mencetak kode
        dewa: <code>w-12 h-12</code> (karena 12 dikali ukuran dasar 4 adalah
        48!).
      </InfoBox>

      <h2>Flexbox Di Ujung Jari Tangan</h2>
      <p>
        Ucapkan selamat tinggal pada{" "}
        <code>
          display: flex; justify-content: space-between; align-items: center;
          flex-direction: column;
        </code>
        . Di Tailwind, keajaiban ini ditebas tajam menjadi satu mantra kalimat
        pendek: <br />
        <code>flex justify-between items-center flex-col</code>.
      </p>

      <InteractiveCodeEditor initialCode={spacingCode} />

      <h2>Kekuatan Ghaib Atribut GAP</h2>
      <p>
        Saat menata daftar link navigasi atau deretan barang, dulu programmer
        selalu tersiksa memberikan <code>margin-right: 15px</code> kecuali pada
        urutan terakhir. Lupakan rasa sakit jiwa itu kawan, lemparkan utilitas
        sakti <code className="text-orange-600 font-bold">gap-x</code> setelah
        menyalakan <code>flex</code>. Jarak celah dijamin akan menganga rapi
        tanpa luber meler kemana-mana. (Coba lihat contoh class{" "}
        <code>gap-3</code> di kodingan barang keranjang belanjaan atas!).
      </p>
    </>
  );
}
