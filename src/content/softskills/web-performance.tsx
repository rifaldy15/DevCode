import React from "react";
import { InfoBox } from "@/components/materi/InfoBox";

export default function WebPerformance() {
  return (
    <>
      <h1>Bab 2: Optimasi Performa Web (Web Performance)</h1>
      <p>
        Berapa detik waktu maksimum yang bersedia kamu tunggu saat membuka
        sebuah alamat website dari layar HP sebelum akhirnya jarimu kesal dan
        menekan tombol panah balik?
      </p>
      <p>
        Google menyebutkan bahwa fakta kasarnya, mayoritas pengunjung{" "}
        <strong>Akan Kabur Pergi</strong> jika halaman kalian belum terlihat
        penuh melebihi <strong>3 Detik</strong>. Di dunia Startup{" "}
        <i>E-Commerce</i>, keterlambatan muat 1 detik = Kerugian kehilangan
        pembeli hingga Milyaran Rupiah per harinya!
      </p>

      <h2>Core Web Vitals (Raport Kesehatan Mbah Google)</h2>
      <p>
        Pada algoritma pencarian global saat ini, Web kalian bukan cuma diadu
        kualitas tulisannya, tapi seberapa "Fit dan Sehat" fisiknya. Google
        menetapkan standar emas (Core Web Vitals) pada tiga indikator metrik
        raksasa:
      </p>
      <ul>
        <li>
          <strong>LCP (Largest Contentful Paint):</strong> Waktu yang
          dipertaruhkan hingga Blok Gambar Raksasa *(Hero Banner)* yang paling
          mendominasi porsi layar selesai dirender.{" "}
          <b>Standar Emas: Bawah 2.5 Detik</b>.
        </li>
        <li>
          <strong>INP (Interaction to Next Paint):</strong> Seberapa ngelag /
          patah-patah layarmu untuk merespon klik pertama kali dari jari
          pengunjung (misal waktu jeda setelah memencet tab menu atas).{" "}
          <b>Standar Emas: Bawah 200 Milidetik</b>.
        </li>
        <li>
          <strong>CLS (Cumulative Layout Shift):</strong> Pernahkah saat mau
          klik berita, tiba-tiba layarnya kegeser kelempar iklan yang telat
          masuk? Inilah CLS! Tingkat kelongsoran layout yang mendadak
          melompat-lompat akibat gambar tidak dipancangkan tinggi ukurannya.{" "}
          <b>Standar Emas: Bawah Skor 0.1</b>.
        </li>
      </ul>

      <InfoBox type="warning" title="Tools Pengukuran Uji Kecepatan">
        Untuk membuktikan klaim performa web buatanmu, pasangkan alamat website
        usahamu ke medan perang suci para programmer:{" "}
        <strong>Google PageSpeed Insights</strong> (Atau ekstensi Google
        Lighthouse). Bila mendapat skor payah kotak Merah, maka websitemu dicap
        "Gagal".
      </InfoBox>

      <h2>Strategi Membunuh Naga Bandwidth: Gambar & Video</h2>
      <p>
        Kesalahan terbesar murid sekolah/kuliah pemula adalah mengekspor desain
        dari aplikasi grafis (Photoshop / Canva), menyajikannya menggunakan
        mentahan asli JPEG raksasa (5 MegaBytes), lalu memuat 10 biji foto itu
        sekaligus ke dalam satu halaman HP *(Boom! Data Kuota Sekarat)*.
      </p>

      <h3>1. Evolusi Format Web Modern (WebP & AVIF)</h3>
      <p>
        Singkirkan jauh-jauh ekstensi file `.png` (Sangat Berat Raksasa) dan
        hentikan pemakaian ekstensi kuno `.jpg`! Zaman now, wajib konversikan
        semua fotomu (Bisa via online tools) menjadi tipe file{" "}
        <strong>`gambar.webp`</strong> atau <strong>`gambar.avif`</strong>.
        Kualitas ketebalan HD-nya sama tajam, tapi ukuran memorinya turun
        drastis 80%!!
      </p>

      <h3>2. Sihir Loding Malas (Lazy Loading)</h3>
      <p>
        Kamu punya artikel dengan sisipan 50 Foto Meme dari atas memanjang
        seloroh ke bawah? Apakah ke 50 Foto itu harus dipaksa ditelan saat
        websitemu baru diklik di bagian Pucuk teratasnya saja?{" "}
        <strong>Tentu Tidak!</strong>.
      </p>
      <p>
        HTML5 Modern sudah menyuntikkan obat dewa penenang yang super gampang
        untuk merem perintah gambar itu agar mau menunggu didownload pas
        disemperi tarikan layar (Scroll) saja, yaitu:
      </p>

      <pre className="bg-slate-900 text-rose-300 p-4 rounded overflow-x-auto text-sm my-4 font-mono shadow-inner border border-slate-700">
        <code>
          {`<!-- Beri Perintah Bantuan Bawaan Loading "Malas" (Lazy) ini: -->
<img 
  src="/images/katalog-produk-panjang-nomor.webp" 
  loading="lazy" 
  alt="Sepatu Terbaru Nike x Supreme" 
  width="400" 
  height="250" 
/>`}
        </code>
      </pre>

      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <h2 style={{ color: "#ef4444" }}>✨ Jaga Kesehatan Performamu! ✨</h2>
        <p>
          <i>
            (Dunia internet memang tanpa batas.. Tapi memori HP pengunjung penuh
            batasan!)
          </i>
        </p>
      </div>
    </>
  );
}
