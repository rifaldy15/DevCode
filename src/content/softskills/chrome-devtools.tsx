import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";

export default function ChromeDevTools() {
  return (
    <>
      <h1>Bab 3: Investigasi Inspektur Layar (DevTools)</h1>
      <p>
        Bagaimana seorang mekanik Bengkel Senior bisa menambal titik ban dalam
        mobil yang meletus tanpa membongkar buta-butaan seluruh kap mesin?
        Mereka memiliki Mesin X-Ray pelacak!
      </p>
      <p>
        Dunia Web Developer pun sama persis. Selamat berkenalan dengan teman
        harian (<i>Daily Basis Best-friend</i>) nomor satu milik Frontend
        Engineer:{" "}
        <strong>
          Google Chrome Developer Tools (Sering Disingkat "Inspect Element")
        </strong>
        .
      </p>

      <h2>Cara Mengeluarkan Jendela Ilmu Sihir Ini</h2>
      <p>
        Di PC/Laptop, Kunjungi website mana saja sejagat raya internet (Contoh:
        Buka Shopee / Twitter). Lalu{" "}
        <strong>
          Klik Kanan layar kosong &rarr; Pilih baris terbawah `Inspect
          (Inspeksi)`
        </strong>
        . Atau bila kamu suka jurus jalan pintas Ninja tekan bersamaan tombol
        panggil dewa: <code>F12</code> atau <code>Ctrl + Shift + I</code>.
      </p>

      <InfoBox type="info" title="Hacker Prank Pemula">
        Pernah dikirimi gambar struk tipuan transfer bank palsu bernilai
        Milyaran oleh kawan usil? Kamu juga bisa loh mengubah saldo rekening
        bank mutasi di web M-Banking-mu menjadi "Rp 99,999,000,000" secara
        sepihak untuk iseng! Caranya adalah melalui{" "}
        <b>Ubah HTML di dalam menu Elements DevTools</b> ini. *(Meski begitu
        angka itu hanya editan fatamorgana palsu di sisi layar komputermu
        sendiri dan akan kembali miskin ketika halaman di muat ulang!)*.
      </InfoBox>

      <h2>The Big Three (Tiga Pintu Tab Pilar Utamanya)</h2>
      <p>
        Ada tiga gerbang jendela utama yang bakal kamu pakai sampai akhir umur
        karir Web Developer untuk mengobati penyakit *(Debugging)*.
      </p>

      <h3>1. Tab "Elements" & Sub-Bar "Styles" (Mata Pisau CSS)</h3>
      <p>
        Bagian ini bertugas membakar dan melihat kerangka tumpangan HTML. Kamu
        bisa melihat tag-tag apa menyelimuti bentuk benda apa.
      </p>
      <ul>
        <li>
          Tugas utama Tab ini adalah{" "}
          <strong>Bermain Suntik CSS Secara Langsung (Live)</strong>. Bila kamu
          sedang bingung mau warna biru atau orange, jangan bolak-balik mengubah
          di *Vscode* Text Editor lalu ngerefresh browsernya melulu!! Ubah
          nilainya secara instan langsung di kotak layar sebelahnya *(Styles
          Menu Tab)* ini! Segera salin/Paste (Kopi) kode menawan yang jadi dari
          sana ke VSCode di saat terakhir.
        </li>
      </ul>

      <h3>2. Tab "Console" (Mata Mata Error Teks JavaScript)</h3>
      <p>
        Jantung Javascript berdetak di sini. Tidak perlu menebak rontokan
        misteri kenapa animasi Slide tidak terputar. Pasti di Tab ini penuh
        peringatan layar menyala warna Merah!
      </p>
      <ul>
        <li>
          Gunakan mantra <code>console.log(bendaAnehItu)</code> di dalam
          rentetan fail kodinganmu, untuk memancing penampakan wujud dari nilai
          yang dikonspirasikan masuk dan keluar menembak peluru jejak layar
          monitor Console ini!
        </li>
      </ul>

      <h3>3. Tab "Network" (Polisi Jalan Tol Jaringan Penyuplai Data Hape)</h3>
      <p>
        Menjadi pahlawan <i>Web Performance</i> (seperti bab sebelumnya) berawal
        dari analisa tabel <strong>"Waterfall" (Air Terjun) Network ini</strong>
        .
      </p>
      <ul>
        <li>
          Siapa yang membuat lambat halaman Login kita ini?! Buka jendela Tab
          ini dan *Refresh* Webnya!. Apakah ada Gambar PNG memuntahkan muatan
          kapal Tongkang berat sebesar ukuran Raksasa `4.0 MB`? Atau ada file
          Audio meledakkan bandwidth seukiran `12 MB`? Dari sinilah kamu
          menangkap oknum kriminal penyebab nge-<i>Lag</i> nya sebuah Web
          Startup!
        </li>
        <li>
          Bila ada koneksi ke Server API Database (Contoh <code>Fetch()</code>{" "}
          Gagal), cek juga nama Tautan yang dipanggil di jajaran barisan kolom{" "}
          <b>Name</b> dan liat kode angka balasan Status <b>`404/500`</b> nya!
        </li>
      </ul>
    </>
  );
}
